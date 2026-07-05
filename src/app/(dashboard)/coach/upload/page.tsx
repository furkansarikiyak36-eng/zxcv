'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import AuthNotice from '@/components/AuthNotice';

// Reads an audio file's duration in the browser so we never store 0
// (progress/streak logic depends on a real duration).
function readDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const audio = document.createElement('audio');
    audio.preload = 'metadata';
    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audio.src);
      resolve(Math.round(audio.duration) || 0);
    };
    audio.onerror = () => resolve(0);
    audio.src = URL.createObjectURL(file);
  });
}

export default function CoachUploadPage() {
  const supabase = supabaseBrowser();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [audio, setAudio] = useState<File | null>(null);
  const [cover, setCover] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const upload = async () => {
    if (!supabase || !audio || !title) return;
    setUploading(true);
    setStatus(null);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setStatus('Please sign in first.');
        return;
      }

      const duration = await readDuration(audio);

      const audioName = `${user.id}/${Date.now()}-${audio.name}`;
      const up = await supabase.storage.from('audio').upload(audioName, audio);
      if (up.error) throw up.error;
      const audioUrl = supabase.storage.from('audio').getPublicUrl(audioName).data.publicUrl;

      let coverUrl: string | null = null;
      if (cover) {
        const coverName = `${user.id}/${Date.now()}-${cover.name}`;
        const cu = await supabase.storage.from('covers').upload(coverName, cover);
        if (!cu.error) coverUrl = supabase.storage.from('covers').getPublicUrl(coverName).data.publicUrl;
      }

      let categoryId: string | null = null;
      if (category.trim()) {
        const slug = category.trim().toLowerCase().replace(/\s+/g, '-');
        const existing = await supabase.from('categories').select('id').eq('slug', slug).maybeSingle();
        const existingRow = existing.data as { id: string } | null;
        if (existingRow) categoryId = existingRow.id;
        else {
          const created = await supabase.from('categories').insert({ name: category.trim(), slug } as never).select('id').single();
          categoryId = (created.data as { id: string } | null)?.id ?? null;
        }
      }

      const insert = await supabase.from('sessions').insert({
        title,
        description,
        audio_url: audioUrl,
        cover_url: coverUrl,
        category_id: categoryId,
        is_premium: isPremium,
        coach_id: user.id,
        duration,
      } as never);
      if (insert.error) throw insert.error;

      setStatus('✓ Session published.');
      setTitle('');
      setDescription('');
      setCategory('');
      setAudio(null);
      setCover(null);
    } catch (e: any) {
      setStatus(`Error: ${e?.message ?? 'upload failed'}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold text-white">Upload a session</h1>
      {!supabase && <AuthNotice />}

      <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} disabled={!supabase} />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={!supabase}
        className="w-full rounded-lg border border-white/20 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none disabled:opacity-50"
        rows={3}
      />
      <Input placeholder="Category (e.g. Morning)" value={category} onChange={(e) => setCategory(e.target.value)} disabled={!supabase} />

      <label className="flex items-center gap-2 text-sm text-slate-300">
        <input type="checkbox" checked={isPremium} onChange={(e) => setIsPremium(e.target.checked)} disabled={!supabase} />
        Premium session
      </label>

      <div>
        <label className="block text-sm text-slate-300">Audio (MP3)</label>
        <input type="file" accept="audio/*" onChange={(e) => setAudio(e.target.files?.[0] ?? null)} disabled={!supabase} className="mt-1 text-sm text-slate-400" />
      </div>
      <div>
        <label className="block text-sm text-slate-300">Cover image</label>
        <input type="file" accept="image/*" onChange={(e) => setCover(e.target.files?.[0] ?? null)} disabled={!supabase} className="mt-1 text-sm text-slate-400" />
      </div>

      {status && <p className="text-sm text-slate-300">{status}</p>}

      <Button onClick={upload} disabled={!supabase || uploading || !title || !audio}>
        {uploading ? 'Uploading…' : 'Publish'}
      </Button>

      <p className="text-xs text-slate-500">
        Requires the <code>audio</code> and <code>covers</code> storage buckets (see supabase/schema.sql).
      </p>
    </div>
  );
}
