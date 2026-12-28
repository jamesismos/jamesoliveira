// Menu de aplicativos: sem JavaScript os ícones continuam abrindo cada app.
const $ = (id) => document.getElementById(id);
const apps = [...document.querySelectorAll('.app')];
const janela = $('janela');
const simples = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function abrir(app) {
  const nome = app.querySelector('span').textContent;
  $('titulo').textContent = nome;
  $('tela').src = `img/apps/${app.id}-tela.webp`;
  $('tela').alt = `Tela do ${nome}`;
  $('desc').textContent = app.dataset.desc;
  $('tec').textContent = app.dataset.tec;
  $('abrir').href = app.href;
  if (!janela.open) janela.showModal();
  history.replaceState(null, '', `#${app.id}`);
}

apps.forEach((app) =>
  app.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !janela.showModal) return;
    e.preventDefault();
    abrir(app);
  }),
);
$('fechar').addEventListener('click', () => janela.close());
janela.addEventListener('click', (e) => e.target === janela && janela.close());
janela.addEventListener('close', () => history.replaceState(null, '', location.pathname));

$('busca').addEventListener('input', (e) => {
  const q = simples(e.target.value.trim());
  document.body.classList.toggle('filtrando', q !== '');
  let achou = 0;
  apps.forEach((app) => {
    const ok = simples(`${app.textContent} ${app.dataset.desc}`).includes(q);
    app.parentElement.hidden = !ok;
    achou += ok;
  });
  $('vazio').hidden = achou > 0;
});
$('busca').addEventListener('keydown', (e) => {
  const primeiro = apps.find((a) => !a.parentElement.hidden);
  if (e.key === 'Enter' && e.target.value.trim() && primeiro) abrir(primeiro);
});

const hora = () => {
  $('relogio').textContent = new Date().toLocaleString('pt-BR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).replace('.', '');
};
hora();
setInterval(hora, 10000);

const pedido = location.hash && document.getElementById(location.hash.slice(1));
if (pedido && pedido.classList.contains('app')) abrir(pedido);
