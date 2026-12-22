import { api, el, run } from './app.js';
import Emoji from './Emoji.js';
export default async box => {
  const list = el('div'), input = el('input', { placeholder: 'សរសេរសារ...', maxLength: 500 });
  const load = async () => list.replaceChildren(...(await api('messages')).map(m => el('article', {}, el('b', {}, m.name + ': '), m.text)));
  const send = el('button', {}, 'ផ្ញើ');
  send.onclick = run(async () => { await api('messages', { text: input.value }); input.value = ''; await load(); });
  box.append(el('p', {}, 'បន្ទប់ជជែករួម'), list, input, Emoji(input), send);
  await load();
  const timer = setInterval(() => box.isConnected ? load().catch(() => {}) : clearInterval(timer), 3000);
};
