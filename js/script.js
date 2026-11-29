const salvo = JSON.parse(localStorage.getItem('habilidades-portfolio') || 'null');
let habilidades = salvo ? salvo.lista : [
  { id: 1, nome: 'HTML', nivel: 90, categoria: 'linguagem' },
  { id: 2, nome: 'CSS', nivel: 70, categoria: 'linguagem' },
  { id: 3, nome: 'JavaScript', nivel: 40, categoria: 'linguagem' },
  { id: 4, nome: 'Git', nivel: 60, categoria: 'ferramenta' },
  { id: 5, nome: 'GitHub', nivel: 50, categoria: 'ferramenta' },
];
let proximoId = salvo ? salvo.proximoId : 6;

function salvar() {
  localStorage.setItem('habilidades-portfolio', JSON.stringify({ lista: habilidades, proximoId: proximoId }));
}
function calcularFalta(nivel, meta = 100) {
  return meta - nivel;
}
function classificarNivel(nivel) {
  if (nivel >= 80) {
    return 'avancado';
  } else if (nivel >= 50) {
    return 'intermediario';
  }
  return 'iniciante';
}
function calcularMedia(lista) {
  if (lista.length === 0) {
    return 0;
  }
  const soma = lista.reduce((total, item) => total + item.nivel, 0);
  return soma / lista.length;
}
function montarResumo(lista) {
  if (lista.length === 0) {
    return 'Nenhuma habilidade encontrada.';
  }
  return `${lista.length} habilidade(s), média de nível ${calcularMedia(lista).toFixed(1)}`;
}
const lista = document.querySelector('#lista-habilidades');
const resumo = document.querySelector('#resumo');
const campoBusca = document.querySelector('#busca');
const formNova = document.querySelector('#form-nova');
const campoNome = document.querySelector('#nova-nome');
const campoNivel = document.querySelector('#nova-nivel');
const botaoMenu = document.querySelector('#botao-menu');
const menuPrincipal = document.querySelector('#menu-principal');
function criarItem(habilidade) {
    const item = document.createElement('li');
    item.dataset.id = habilidade.id;
    const faixa = classificarNivel(habilidade.nivel);
    item.classList.add(faixa);
    const texto = document.createElement('span');
    texto.textContent = `${habilidade.nome}: nível ${habilidade.nivel} (${faixa}), faltam ${calcularFalta(habilidade.nivel)} pontos`;
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Remover';
    botao.dataset.acao = 'remover';
    botao.classList.add('botao');
    item.append(texto, botao);
    return item;
    }
function desenhar() {
    const textoBusca = campoBusca.value.trim().toLowerCase();
    const visiveis = habilidades.filter((h) => h.nome.toLowerCase().includes(textoBusca));
    lista.replaceChildren(...visiveis.map(criarItem));
    resumo.textContent = montarResumo(visiveis);
    }
function tratarCliqueNaLista(evento) {
    const botao = evento.target.closest('button[data-acao]');
    if (botao === null) {
    return;
    }
const id = Number(botao.closest('li').dataset.id);
if (botao.dataset.acao === 'remover') {
    habilidades = habilidades.filter((h) => h.id !== id);
    }
salvar();
desenhar();
}
function tratarNovaHabilidade(evento) {
    evento.preventDefault(); 
    habilidades.push({ id: proximoId, nome: campoNome.value.trim(), nivel: Number(campoNivel.value), categoria: 'linguagem' });
    proximoId++;
    formNova.reset();
    salvar();
    desenhar();
    }
function alternarMenu() {
    const aberto = menuPrincipal.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    }
function fecharMenuComEscape(evento) {
    if (evento.key === 'Escape' && menuPrincipal.classList.contains('aberto')) {
        menuPrincipal.classList.remove('aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
        botaoMenu.setAttribute('aria-label', 'Abrir menu');
        botaoMenu.focus(); 
        }
    }
function iniciarLista() { lista.addEventListener('click', tratarCliqueNaLista); }
function iniciarBusca() { campoBusca.addEventListener('input', desenhar); }
function iniciarFormulario() { formNova.addEventListener('submit', tratarNovaHabilidade); }
function iniciarMenu() {
    botaoMenu.addEventListener('click', alternarMenu);
    document.addEventListener('keydown', fecharMenuComEscape);
    }
desenhar();
iniciarLista();
iniciarBusca();
iniciarFormulario();
iniciarMenu();