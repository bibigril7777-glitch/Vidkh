import { el } from './app.js';
export default box => box.append(
  el('p', {}, 'សូមស្វាគមន៍! ចែករំលែក និងជជែកជាមួយមិត្តភក្តិ។'),
  el('a', { href: localStorage.token ? '#feed' : '#account' }, localStorage.token ? 'មើលព័ត៌មាន' : 'ចូលគណនី'));
