'use client';

import { useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { Upload, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import useSWR from 'swr';

interface UploadResult { message: string; version: string; totalLevels: number; totalModules: number; sizeBytes: number }
interface CurriculumVersion { _id: string; version: string; filename: string; isActive: boolean; sizeBytes: number; uploadedAt: string }

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function AdminPage() {
  const { data: session } = useSession();
  const t = useTranslations('admin');
  const { data: versionsData, mutate } = useSWR<{ versions: CurriculumVersion[] }>('/api/admin/upload', fetcher);

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (session?.user?.role !== 'admin') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-slate-500">{t('noAccess')}</p>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!selected.name.endsWith('.md')) { setUploadError('Only .md files accepted.'); return; }
    if (selected.size > 5 * 1024 * 1024) { setUploadError('File must be < 5 MB.'); return; }
    setFile(selected); setUploadError(''); setResult(null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true); setUploadError(''); setResult(null);
    const formData = new FormData();
    formData.append('curriculum', file);
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) { setUploadError(data.error ?? t('upload.error')); }
      else { setResult(data); setFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; toast.success(t('upload.success')); await mutate(); }
    } catch { setUploadError('Network error.'); }
    finally { setUploading(false); }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
        <p className="mt-1 text-slate-500">{t('upload.desc')}</p>
      </div>

      <Card className="mb-6">
        <CardTitle className="mb-5">{t('upload.title')}</CardTitle>
        <div
          className={`mb-4 rounded-xl border-2 border-dashed p-10 text-center transition-colors ${file ? 'border-primary-400 bg-primary-50' : 'border-slate-300 bg-slate-50 hover:border-primary-300'}`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const dropped = e.dataTransfer.files[0]; if (dropped) { const fakeEvent = { target: { files: [dropped] } } as unknown as React.ChangeEvent<HTMLInputElement>; handleFileChange(fakeEvent); } }}
        >
          <Upload className="mx-auto mb-3 h-10 w-10 text-slate-400" />
          {file ? (
            <div><p className="font-medium text-primary-700">{file.name}</p><p className="text-sm text-primary-500">{(file.size / 1024).toFixed(1)} KB</p></div>
          ) : (
            <div><p className="font-medium text-slate-600">.md ファイルをドロップ</p><p className="mt-1 text-sm text-slate-400">最大 5 MB</p></div>
          )}
          <input ref={fileInputRef} type="file" accept=".md" onChange={handleFileChange} className="hidden" />
          <button onClick={() => fileInputRef.current?.click()}
            className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-600 hover:border-primary-400 hover:text-primary-600 transition-colors">
            {t('upload.select')}
          </button>
        </div>

        {uploadError && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> {uploadError}
          </div>
        )}
        {result && (
          <div className="mb-4 rounded-lg border border-success-200 bg-success-50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-5 w-5 text-success-600" />
              <p className="font-medium text-success-700">{result.message}</p>
            </div>
            <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {[['Version', result.version], ['Levels', result.totalLevels], ['Modules', result.totalModules], ['Size', `${(result.sizeBytes / 1024).toFixed(1)} KB`]].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-white p-2 text-center border border-success-200">
                  <dt className="text-xs text-success-600">{label}</dt><dd className="font-bold text-success-800">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <Button onClick={handleUpload} disabled={!file} loading={uploading}>
          <Upload className="h-4 w-4" />
          {uploading ? t('upload.uploading') : t('upload.submit')}
        </Button>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <CardTitle>{t('currentVersion')}</CardTitle>
          <button onClick={() => mutate()} className="text-slate-400 hover:text-slate-600 transition-colors"><RefreshCw className="h-4 w-4" /></button>
        </div>
        {!versionsData?.versions?.length ? (
          <p className="text-sm text-slate-400">No versions uploaded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead><tr className="border-b border-slate-200">
                {['Filename', 'Version', 'Uploaded', 'Status'].map((h) => (
                  <th key={h} className="pb-2 pr-4 text-left text-xs font-medium text-slate-500">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {versionsData.versions.map((v) => (
                  <tr key={v._id} className="border-b border-slate-100">
                    <td className="py-2 pr-4 font-mono text-xs text-slate-700">{v.filename}</td>
                    <td className="py-2 pr-4 text-slate-600">{v.version}</td>
                    <td className="py-2 pr-4 text-slate-500">{new Date(v.uploadedAt).toLocaleDateString('ja-JP')}</td>
                    <td className="py-2">
                      {v.isActive
                        ? <span className="rounded-full bg-success-50 px-2.5 py-0.5 text-xs font-medium text-success-700">Active</span>
                        : <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-500">Archived</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
