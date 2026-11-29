const habilidades = [
  { id: 1, nome: 'HTML', nivel: 90, categoria: 'linguagem' },
  { id: 2, nome: 'CSS', nivel: 70, categoria: 'linguagem' },
  { id: 3, nome: 'JavaScript', nivel: 40, categoria: 'linguagem' },
  { id: 4, nome: 'Git', nivel: 60, categoria: 'ferramenta' },
  { id: 5, nome: 'GitHub', nivel: 50, categoria: 'ferramenta' },
];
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
  const soma = lista.reduce((total, item) => total + item.nivel, 0);
  return soma / lista.length;
}
function criarItem(habilidade) {
  const item = document.createElement('li');
  const faixa = classificarNivel(habilidade.nivel);
  item.textContent = `${habilidade.nome}: nível ${habilidade.nivel} (${faixa}), faltam ${calcularFalta(habilidade.nivel)} pontos`;
  item.classList.add(faixa); 
  return item;
}
function mostrarPainel() {
  const areaLista = document.querySelector('#lista-habilidades');
  const areaResumo = document.querySelector('#resumo');
  if (areaLista === null || areaResumo === null) { 
    console.error('Área do painel não encontrada.');
    return;
  }
  const avancadas = habilidades.filter((h) => classificarNivel(h.nivel) === 'avancado'); 
  const itens = habilidades.map(criarItem);                                              
  areaLista.append(...itens);
  areaResumo.textContent = `${habilidades.length} habilidades, ${avancadas.length} em nível avançado, média ${calcularMedia(habilidades).toFixed(1)}`;
}
mostrarPainel();