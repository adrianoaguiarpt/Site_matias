// Aviso de cookies (LGPD). O único conteúdo que pode gravar cookies é o mapa do Google.
(() => {
  const CHAVE = 'matias-cookies';
  const MAPA = 'https://www.google.com/maps?q=R.+Marechal+Deodoro,+386,+S%C3%A3o+Pedro,+Camocim+-+CE&output=embed';
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
  const guardar = v => { try { localStorage.setItem(CHAVE, v); } catch { /* armazenamento bloqueado */ } };
  const raiz = document.documentElement;

  const carregarMapa = () => {
    const caixa = document.querySelector('.mapa');
    if (!caixa || caixa.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = MAPA; f.title = 'Mapa da Clínica José Linhares'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    caixa.replaceChildren(f);
  };

  const fechar = () => { document.querySelector('.aviso')?.remove(); raiz.style.removeProperty('--aviso'); };

  const escolher = valor => {
    guardar(valor); fechar();
    if (valor === 'aceitou') carregarMapa();
    else if (document.querySelector('.mapa iframe')) location.reload();
  };

  const abrir = () => {
    fechar();
    const a = document.createElement('section');
    a.className = 'aviso'; a.setAttribute('aria-label', 'Aviso de cookies');
    a.innerHTML = '<p><b>Cookies e privacidade.</b> O mapa do Google pode usar cookies e coletar dados como o seu IP. Ele só carrega se você aceitar ou pedir. Não usamos publicidade nem análise de audiência. <a href="privacidade.html#cookies">Saiba mais</a></p>' +
      '<div><button type="button" class="btn" data-escolha="rejeitou">Rejeitar</button><button type="button" class="btn" data-escolha="aceitou">Aceitar</button></div>';
    a.querySelectorAll('[data-escolha]').forEach(b => b.onclick = () => escolher(b.dataset.escolha));
    document.body.append(a);
    raiz.style.setProperty('--aviso', a.offsetHeight + 'px');
  };

  document.querySelectorAll('[data-cookies]').forEach(b => b.onclick = abrir);
  const botaoMapa = document.querySelector('#verMapa');
  if (botaoMapa) botaoMapa.onclick = carregarMapa;

  if (ler() === 'aceitou') carregarMapa();
  else if (ler() !== 'rejeitou') abrir();
})();
