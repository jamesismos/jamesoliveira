// Menu de aplicativos: sem JavaScript os ícones continuam abrindo cada app.
const $ = (id) => document.getElementById(id);
const apps = [...document.querySelectorAll('.app')];
const janela = $('janela');
const simples = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Pastas: o grupo de cada app está no data-pasta dele, na ordem da lista abaixo.
const ORDEM = ['Academia e esportes', 'Estudos', 'Trabalho e Direito', 'Tecnologia', 'Saúde e rotina', 'Jogos', 'Música e eventos'];
const apelido = (nome) => simples(nome).replace(/[^a-z]+/g, '-');
const pastas = ORDEM.map((nome) => {
  const dela = apps.filter((a) => a.dataset.pasta === nome);
  const item = document.createElement('li');
  const botao = Object.assign(document.createElement('button'), { type: 'button', className: 'app pasta', id: apelido(nome) });
  const capa = Object.assign(document.createElement('span'), { className: 'capa' });
  capa.append(...dela.slice(0, 4).map((a) => a.querySelector('img').cloneNode()));
  botao.append(capa, Object.assign(document.createElement('span'), { textContent: nome }));
  botao.setAttribute('aria-haspopup', 'dialog');
  botao.addEventListener('click', () => {
    $('t-pasta').textContent = nome;
    $('pasta').dataset.aberta = botao.id;
    $('pasta').querySelector('ul').replaceChildren(
      ...dela.map((a) => {
        const copia = a.parentElement.cloneNode(true);
        copia.hidden = false;
        copia.firstElementChild.removeAttribute('id');
        copia.firstElementChild.addEventListener('click', (e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          abrir(a);
        });
        return copia;
      }),
    );
    $('pasta').showModal();
    history.replaceState(null, '', `#${botao.id}`);
  });
  item.append(botao);
  return item;
});
document.querySelector('.grade').prepend(...pastas);

function abrir(app) {
  const nome = app.querySelector('span').textContent;
  $('titulo').textContent = nome;
  $('tela').src = `img/apps/${app.id}-tela.webp`;
  $('tela').alt = `Tela do ${nome}`;
  $('desc').textContent = app.dataset.sinopse || app.dataset.desc;
  $('tec').textContent = app.dataset.tec;
  $('onde').replaceChildren(
    ...app.dataset.onde.split(', ').map((x) => Object.assign(document.createElement('li'), { textContent: x })),
  );
  $('aviso').textContent = app.dataset.aviso || '';
  $('aviso').hidden = !app.dataset.aviso;
  $('abrir').href = app.href;
  $('abrir').textContent = app.dataset.botao || 'Abrir o app';
  $('mandar').textContent = 'Compartilhar';
  if (!janela.open) janela.showModal();
  history.replaceState(null, '', `#${app.id}`);
}

// Manda o endereço do app. Sem a janela do celular, copia o link.
$('mandar').addEventListener('click', async () => {
  const url = $('abrir').href;
  if (navigator.share) {
    try {
      await navigator.share({ title: $('titulo').textContent, url });
    } catch {
      // a pessoa desistiu
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    $('mandar').textContent = 'Link copiado';
  } catch {
    $('mandar').textContent = 'Não copiou. Tente de novo.';
  }
});

// Currículo e certificados abrem aqui dentro, sem sair do menu.
function mostrar(link) {
  const visor = $('visor');
  const [quadro, imagem] = [visor.querySelector('iframe'), visor.querySelector('img')];
  const foto = /\.png$/.test(link.href);
  $('t-visor').textContent = link.dataset.titulo;
  quadro.hidden = foto;
  imagem.hidden = !foto;
  if (foto) {
    imagem.src = link.href;
    imagem.alt = `Certificado: ${link.dataset.titulo}`;
  } else if (!quadro.src) quadro.src = link.href;
  return foto ? 'documentos' : 'curriculo';
}

document.querySelectorAll('.app:not(.pasta), [data-janela]').forEach((link) =>
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !janela.showModal) return;
    e.preventDefault();
    const outra = link.dataset.janela && $(link.dataset.janela);
    if (!outra) return abrir(link);
    const endereco = outra.id === 'visor' ? mostrar(link) : outra.id;
    outra.showModal();
    history.replaceState(null, '', `#${endereco}`);
  }),
);
document.querySelectorAll('dialog').forEach((d) => {
  d.querySelector('.fechar').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => e.target === d && d.close());
  d.addEventListener('close', () => history.replaceState(null, '', $('pasta').open ? `#${$('pasta').dataset.aberta}` : location.pathname));
});
document.querySelectorAll('.copiar').forEach((b) => {
  const texto = b.textContent;
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copia);
      b.textContent = 'Copiado';
    } catch {
      b.textContent = 'Não copiou. Use o QR Code.';
    }
    setTimeout(() => (b.textContent = texto), 2500);
  });
});

// Sem busca, vale o jeito escolhido (pastas ou todos). Com busca, procura em todos os apps.
let modo = 'pastas';
try {
  if (localStorage.getItem('apps-modo') === 'todos') modo = 'todos';
} catch {
  // navegador sem armazenamento: começa em pastas
}
function desenhar() {
  const q = simples($('busca').value.trim());
  const emPastas = modo === 'pastas' && !q;
  document.body.classList.toggle('filtrando', q !== '');
  document.body.classList.toggle('em-pastas', emPastas);
  pastas.forEach((p) => (p.hidden = !emPastas));
  let achou = 0;
  apps.forEach((app) => {
    const { pasta = '', desc, sinopse = '', onde = '' } = app.dataset;
    const ok = emPastas ? !pasta : simples(`${app.textContent} ${pasta} ${desc} ${sinopse} ${onde}`).includes(q);
    app.parentElement.hidden = !ok;
    achou += ok;
  });
  $('vazio').hidden = achou > 0;
  document.querySelectorAll('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === modo));
}
document.querySelector('.modo').hidden = false;
document.querySelectorAll('[data-modo]').forEach((b) =>
  b.addEventListener('click', () => {
    modo = b.dataset.modo;
    try {
      localStorage.setItem('apps-modo', modo);
    } catch {
      // só não lembra na próxima visita
    }
    desenhar();
  }),
);
$('busca').addEventListener('input', desenhar);
desenhar();
$('busca').addEventListener('keydown', (e) => {
  const primeiro = apps.find((a) => !a.parentElement.hidden);
  if (e.key === 'Enter' && e.target.value.trim() && primeiro) primeiro.click();
});

const hora = () => {
  $('relogio').textContent = new Date().toLocaleString('pt-BR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).replace('.', '');
};
hora();
setInterval(hora, 10000);

const nome = location.hash.slice(1);
const pedido =
  nome === 'sobre' || nome === 'curriculo'
    ? document.querySelector(nome === 'sobre' ? '[data-janela="sobre"]' : '[data-titulo="Currículo"]')
    : nome && ($(`abre-${nome}`) || $(nome));
if (pedido && pedido.matches('.app, [data-janela]')) pedido.click();
