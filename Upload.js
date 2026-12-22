import { el } from './app.js';
export default function Upload() {
  const input = el('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm' });
  const send = async () => {
    const file = input.files[0];
    if (!file) return null;
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', headers: { authorization: localStorage.token || '' }, body: form });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return { url: data.url, isVideo: file.type.startsWith('video/') };
  };
  return { node: input, send };
}
