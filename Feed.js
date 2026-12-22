import { api, el, run, render } from './app.js';
import Upload from './Upload.js';
import Emoji from './Emoji.js';
export function postCard(p) {
  const card = el('article', {}, el('b', {}, p.name), el('p', {}, p.text));
  if (p.video) card.append(el('video', { src: p.video, controls: true, playsInline: true, preload: 'metadata' }));
  if (p.image) card.append(el('img', { src: p.image, alt: '', loading: 'lazy', style: 'max-width:100%' }));
  const like = el('button', {}, `${p.liked ? '❤️' : '🤍'} ${p.likes}`);
  like.onclick = run(async () => { await api(`posts/${p.id}/like`, {}); await render(); });
  card.append(like);
  return card;
}
export default async box => {
  const posts = await api('posts');
  const input = el('textarea', { placeholder: 'តើអ្នកកំពុងគិតអ្វី?' });
  const video = el('input', { placeholder: 'តំណវីដេអូ .mp4 (មិនចាំបាច់)' });
  const up = Upload();
  const send = el('button', {}, 'ផុស');
  send.onclick = run(async () => { send.disabled = true;
    try {
      const file = await up.send();
      await api('posts', { text: input.value, video: file?.isVideo ? file.url : video.value, image: file && !file.isVideo ? file.url : '' });
    } finally { send.disabled = false; }
    await render(); });
  box.append(input, Emoji(input), up.node, video, send, ...posts.map(postCard));
};
