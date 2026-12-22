import { el } from './app.js';
export default input => el('div', {}, ...['😀','😂','😍','👍','🙏','🎉','❤️'].map(e =>
  el('button', { type: 'button', onclick: () => { input.value += e; input.focus(); } }, e)));
