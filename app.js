import Home from './Home.js';
import Feed from './Feed.js';
import Reels from './Reels.js';
import Message from './message.js';
import Account from './Account.js';
import Setting from './Setting.js';
import About from './About.js';
import Version from './Version.js';
import copyright from './Copyright.js';

const pages = { home: ['ទំព័រដើម', Home], feed: ['ព័ត៌មាន', Feed], reels: ['Reels', Reels],
  message: ['សារ', Message], account: ['គណនី', Account], setting: ['ការកំណត់', Setting],
  about: ['អំពី', About], version: ['ជំនាន់', Version] };

export async function api(path, body, method) {
  const res = await fetch('/api/' + path, {
    method: method || (body ? 'POST' : 'GET'),
    headers: { 'Content-Type': 'application/json', authorization: localStorage.token || '' },
    body: body && JSON.stringify(body) });
  const data = await res.json();
  if (res.status === 401 && path !== 'verify') { delete localStorage.token; location.hash = 'account'; }
  if (!res.ok) throw new Error(data.error);
  return data;
}
export function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
export const run = fn => async () => { try { await fn(); } catch (e) { alert(e.message); } };

export async function render() {
  const key = location.hash.slice(1);
  const [title, page] = pages[key] || pages.home;
  const box = el('div');
  document.querySelector('#app').replaceChildren(el('h1', {}, title), box);
  try { await page(box); } catch (e) { box.append(el('p', {}, e.message)); }
}
for (const [k, [label]] of Object.entries(pages))
  document.querySelector('#nav').append(el('a', { href: '#' + k }, label));
document.querySelector('#foot').textContent = copyright;
document.body.style.fontSize = localStorage.size || '16px';
addEventListener('hashchange', render);
render();
