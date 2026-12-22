import { el } from './app.js';
export default box => {
  for (const [label, size] of [['អក្សរធម្មតា', '16px'], ['អក្សរធំ', '20px']])
    box.append(el('button', { onclick: () => { localStorage.size = size; document.body.style.fontSize = size; } }, label), ' ');
};
