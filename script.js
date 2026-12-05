(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WHATSAPP = '5588996447659';
  const MAPA = 'https://www.google.com/maps?q=R.+Marechal+Deodoro,+386,+S%C3%A3o+Pedro,+Camocim+-+CE&output=embed';

  // menu móvel
  const burger = $('#burger'), menu = $('#menu');
  const fechar = () => { menu.classList.remove('aberto'); burger.setAttribute('aria-expanded', 'false'); };
  burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('aberto'));
  $$('a', menu).forEach(a => a.addEventListener('click', fechar));
  addEventListener('keydown', e => e.key === 'Escape' && fechar());

  // revelar ao rolar
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
    $$('.revela').forEach(el => io.observe(el));
  }

  // ampliação (mangás e galeria, cada grupo navega entre si)
  const lb = $('#lightbox'), lbImg = $('img', lb);
  let grupo = [], i = 0;
  const mostrar = n => { i = (n + grupo.length) % grupo.length; lbImg.src = grupo[i].dataset.full; lbImg.alt = $('img', grupo[i]).alt; lb.scrollTop = 0; };
  $$('.zoom').forEach(b => b.onclick = () => { grupo = $$('.zoom', b.closest('.mangas, .galeria')); mostrar(grupo.indexOf(b)); lb.showModal(); });
  $('.x', lb).onclick = () => lb.close();
  $('.ant', lb).onclick = () => mostrar(i - 1);
  $('.seg', lb).onclick = () => mostrar(i + 1);
  lb.addEventListener('click', e => e.target === lb && lb.close());
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostrar(i - 1); if (e.key === 'ArrowRight') mostrar(i + 1); });

  // agendamento → WhatsApp
  const form = $('#form'), data = form.elements.data;
  const hoje = new Date(); data.min = new Date(hoje - hoje.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $$('[data-mod]').forEach(a => a.addEventListener('click', () => $(`input[name=mod][value="${a.dataset.mod}"]`, form).checked = true));
  form.onsubmit = e => {
    e.preventDefault();
    const f = new FormData(form), d = f.get('data');
    const msg = ['Olá, Matias! Vim pelo site e gostaria de agendar um atendimento.', '',
      `Nome: ${f.get('nome').trim()}`, `Atendimento para: ${f.get('publico')}`, `Modalidade: ${f.get('mod')}`, `Período: ${f.get('periodo')}`,
      d ? `Data desejada: ${d.split('-').reverse().join('/')}` : null].filter(l => l !== null).join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  // mapa só carrega a pedido
  $('#verMapa').onclick = e => {
    const f = document.createElement('iframe'); f.src = MAPA; f.title = 'Mapa da Clínica José Linhares'; f.referrerPolicy = 'no-referrer-when-downgrade';
    e.target.parentElement.replaceChildren(f);
  };
})();
