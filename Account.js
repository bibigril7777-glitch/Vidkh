import { api, el, run, render } from './app.js';
export default async box => {
  if (localStorage.token) {
    const me = await api('me');
    const name = el('input', { value: me.name, maxLength: 40 });
    box.append(name,
      el('button', { onclick: run(async () => { await api('me', { name: name.value }, 'PUT'); alert('បានរក្សាទុក'); }) }, 'រក្សាទុកឈ្មោះ'), ' ',
      el('button', { onclick: () => { delete localStorage.token; render(); } }, 'ចាកចេញ'));
    return;
  }
  const phone = el('input', { placeholder: 'លេខទូរស័ព្ទ', type: 'tel' });
  const code = el('input', { placeholder: 'កូដ 6 ខ្ទង់', inputMode: 'numeric' });
  const soon = () => alert('មិនទាន់ភ្ជាប់ Facebook ទេ');
  const enter = token => { localStorage.token = token; location.hash = 'feed'; };
  const gbox = el('div');
  api('config').then(({ googleClientId }) => {
    if (!googleClientId) return gbox.append('Google៖ ត្រូវដាក់ GOOGLE_CLIENT_ID ក្នុង .env');
    const start = () => {
      google.accounts.id.initialize({ client_id: googleClientId,
        callback: r => run(async () => enter((await api('google', { credential: r.credential })).token))() });
      google.accounts.id.renderButton(gbox, { text: 'signup_with', size: 'large' });
    };
    if (window.google) start();
    else document.head.append(el('script', { src: 'https://accounts.google.com/gsi/client', onload: start }));
  }).catch(e => gbox.append(e.message));
  box.append(phone,
    el('button', { onclick: run(async () => { const r = await api('otp', { phone: phone.value });
      if (r.code) return enter((await api('verify', { phone: phone.value, code: r.code })).token);
      alert('មើលកូដក្នុង terminal របស់ server'); }) }, 'បន្តដោយលេខទូរស័ព្ទ'),
    code,
    el('button', { onclick: run(async () => { localStorage.token = (await api('verify', { phone: phone.value, code: code.value })).token; location.hash = 'feed'; }) }, 'ចូលគណនី'),
    el('hr'), gbox, el('button', { onclick: soon }, 'Facebook'));
};
