import { api, el } from './app.js';
import { postCard } from './Feed.js';
export default async box => {
  const reels = (await api('posts')).filter(p => p.video);
  box.append(...(reels.length ? reels.map(postCard) : [el('p', {}, 'មិនទាន់មានវីដេអូ។ ផុសតំណវីដេអូនៅទំព័រព័ត៌មាន។')]));
};
