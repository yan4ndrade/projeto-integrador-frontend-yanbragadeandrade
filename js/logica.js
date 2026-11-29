/*
  TEMA: Portfólio, análise das minhas habilidades
  ENTRADA: um nível mínimo (0 a 100), digitado com prompt
  PROCESSAMENTO: classificar cada habilidade, contar quantas atingem o mínimo,
                 somar os níveis e descobrir a mais forte
  SAÍDA: frases no console (template literal) e uma tabela (console.table)

  PSEUDOCÓDIGO:
  1. Pedir o nível mínimo e validar (cancelar, vazio, não número, fora de 0 a 100)
  2. Para cada habilidade: classificar em Avançado, Intermediário ou Iniciante
  3. No mesmo laço: contar as que atingem o mínimo, somar os níveis, guardar a mais forte
  4. Mostrar o resumo e a tabela
  5. Perguntar nomes de habilidades até a pessoa digitar 'sair'

  TESTE DE MESA (nível mínimo = 60)
  volta | habilidade | nivel | faixa         | totalNiveis | acimaDoMinimo | maisForte
    1   | HTML       |  90   | Avançado      |     90      |       1       | HTML
    2   | CSS        |  70   | Intermediário |    160      |       2       | HTML
    3   | JavaScript |  40   | Iniciante     |    200      |       2       | HTML
*/

const listaHabilidades = [
  { nome: 'HTML', nivel: 90, categoria: 'linguagem' },
  { nome: 'CSS', nivel: 70, categoria: 'linguagem' },
  { nome: 'JavaScript', nivel: 40, categoria: 'linguagem' },
  { nome: 'Git', nivel: 60, categoria: 'ferramenta' },
  { nome: 'GitHub', nivel: 50, categoria: 'ferramenta' },
];

function analisar() {
  // 1) Entrada e validação: cancelar (null), vazio, não número e fora da faixa
  const resposta = prompt('Digite o nível mínimo (0 a 100):');
  if (resposta === null || resposta.trim() === '') {
    console.log('Análise cancelada.');
    return;
  }
  const nivelMinimo = Number(resposta); // prompt devolve texto: converter evita '7' + '0' virar '70'
  if (Number.isNaN(nivelMinimo) || nivelMinimo < 0 || nivelMinimo > 100) {
    alert('Digite um número entre 0 e 100.');
    return;
  }

  // 2) Laço com três padrões: acumulador, contador e máximo
  let totalNiveis = 0;
  let acimaDoMinimo = 0;
  let maisForte = listaHabilidades[0];
  const relatorio = [];

  for (const habilidade of listaHabilidades) {
    // if / else if / else: do mais alto para o mais baixo (a ordem importa)
    let faixa;
    if (habilidade.nivel >= 80) {
      faixa = 'Avançado';
    } else if (habilidade.nivel >= 50) {
      faixa = 'Intermediário';
    } else {
      faixa = 'Iniciante';
    }

    // switch sobre um texto (a categoria): break em todos os cases e um default
    let dica;
    switch (habilidade.categoria) {
      case 'linguagem':
        dica = 'Pratique fazendo pequenos projetos.';
        break;
      case 'ferramenta':
        dica = 'Pratique usando no dia a dia.';
        break;
      default:
        dica = 'Sem dica para esta categoria.';
    }

    totalNiveis += habilidade.nivel;               // acumulador
    if (habilidade.nivel >= nivelMinimo) {         // contador
      acimaDoMinimo++;
    }
    if (habilidade.nivel > maisForte.nivel) {      // máximo
      maisForte = habilidade;
    }
    relatorio.push({ nome: habilidade.nome, nivel: habilidade.nivel, faixa: faixa, dica: dica });
  }

  // 3) Saída
  const media = totalNiveis / listaHabilidades.length;
  console.log(`Habilidades com nível a partir de ${nivelMinimo}: ${acimaDoMinimo} de ${listaHabilidades.length}`);
  console.log(`Média dos níveis: ${media.toFixed(1)}`);
  console.log(`Habilidade mais forte: ${maisForte.nome} (${maisForte.nivel})`);
  console.table(relatorio);

  // 4) while: a condição ('comando') é atualizada dentro do bloco, então o laço termina
  let comando = '';
  while (comando !== 'sair') {
    const entrada = prompt('Digite o nome de uma habilidade para ver o nível (ou sair):');
    if (entrada === null) {
      break;
    }
    comando = entrada.trim().toLowerCase();
    if (comando !== 'sair') {
      let encontrada = null;
      for (const habilidade of listaHabilidades) {
        if (habilidade.nome.toLowerCase() === comando) {
          encontrada = habilidade;
        }
      }
      if (encontrada !== null) {
        alert(`${encontrada.nome}: nível ${encontrada.nivel}`);
      } else {
        alert('Habilidade não encontrada.');
      }
    }
  }
}

// Roda a análise quando o botão é clicado (eventos de verdade são assunto da Aula 12)
document.querySelector('#botao-analisar').addEventListener('click', analisar);