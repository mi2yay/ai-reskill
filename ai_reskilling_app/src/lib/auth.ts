import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { connectDB } from './mongodb';
import UserModel from '@/models/User';

export const authOptions: NextAuthOptions = {
  providers: [
    // ─── Email / Password ────────────────────────────────────────────────────
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        await connectDB();

        // Select password field explicitly (excluded by default via schema)
        const user = await UserModel.findOne({ email: credentials.email.toLowerCase() }).select(
          '+password'
        );

        if (!user) throw new Error('No account found with that email');
        if (!user.password) throw new Error('This account uses Google sign-in');

        const isValid = await user.comparePassword(credentials.password);
        if (!isValid) throw new Error('Incorrect password');

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),

    // ─── Google OAuth ────────────────────────────────────────────────────────
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    }),
  ],

  callbacks: {
    // Persist role and id into the JWT token
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? 'user';
      }

      // On Google sign-in, upsert user in DB
      if (account?.provider === 'google' && token.email) {
        await connectDB();
        const existingUser = await UserModel.findOne({ email: token.email });

        if (!existingUser) {
          const newUser = await UserModel.create({
            email: token.email,
            name: token.name ?? 'User',
            image: token.picture,
            googleId: token.sub,
            role: 'user',
          });
          token.id = newUser._id.toString();
          token.role = 'user';
        } else {
          token.id = existingUser._id.toString();
          token.role = existingUser.role;
        }
      }

      return token;
    },

    // Expose token fields to the client session
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },

  pages: {
    signIn: '/login',
    error: '/login',
  },

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  secret: process.env.NEXTAUTH_SECRET,
};
