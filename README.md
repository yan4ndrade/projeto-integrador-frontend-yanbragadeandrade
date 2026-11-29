# Portfólio de Yan Braga de Andrade

Este é o meu portfólio pessoal, desenvolvido como Projeto Integrador da disciplina de
Desenvolvimento Front-end para Web. O site vai apresentar quem eu sou, minhas habilidades 
e os projetos que vou construindo ao longo do semestre.

Projeto Integrador da disciplina **Desenvolvimento Front-end para Web**, feito só com HTML, CSS e JavaScript puros.

## O que tem no site
- **HTML semântico e formulário de contato** (Aulas 2 e 3): `header`, `main`, `section`, `footer`, campos com `label`, `required` e `pattern`.
- **Vídeo** (Aula 4): demonstração em MP4 e WebM, com poster e `preload="metadata"`.
- **Gráficos** (Aula 5): logotipo em SVG acessível e gráfico de barras animado em Canvas.
- **CSS base** (Aula 6): variáveis, classes reutilizáveis, box model e fontes em `rem`.
- **Layout e navegação** (Aulas 7 e 8): navbar com Flexbox, grade responsiva com Grid, dropdown, menu fixo no topo e botão hambúrguer.
- **Lógica em JavaScript** (Aula 9): análise das habilidades, com resultado no Console ao clicar em "Analisar minhas habilidades".
- **Painel de habilidades** (Aulas 11 e 12): lista desenhada a partir de um array, com busca, remoção e cadastro de novas habilidades.

## Estrutura de pastas
- `index.html`: página única
- `css/reset.css` e `css/style.css`: estilos
- `js/grafico.js`: gráfico em Canvas
- `js/logica.js`: análise com `prompt` e laços
- `js/script.js`: painel de habilidades e eventos
- `assets/images/` e `assets/video/`: imagens e vídeo

## Como rodar
Abra o `index.html` no navegador, de preferência com a extensão **Live Server** do VS Code.

## Eventos e funções (Aula 12)
| Evento | Onde | Função | O que acontece |
|---|---|---|---|
| `click` | botão hambúrguer | `alternarMenu` | abre ou fecha o menu e atualiza `aria-expanded` |
| `keydown` (Escape) | documento | `fecharMenuComEscape` | fecha o menu e devolve o foco ao botão |
| `input` | campo de busca | `desenhar` | filtra a lista e atualiza o resumo |
| `click` | lista de habilidades | `tratarCliqueNaLista` | remove o item clicado (um só ouvinte na lista, por delegação) |
| `submit` | formulário de nova habilidade | `tratarNovaHabilidade` | adiciona o item ao array e redesenha |
| `click` | botão "Analisar minhas habilidades" | `analisar` | roda a análise e mostra o relatório no Console |

**Como a tela é atualizada:** os dados ficam no array `habilidades`. Cada evento altera esse array e chama `desenhar()`, que refaz a lista e o resumo a partir dele. O resumo fica em uma região `aria-live`, então leitores de tela anunciam a mudança. Os textos entram na página com `textContent`, nunca com `innerHTML`.

## Tecnologias
HTML5, CSS3 (Flexbox e Grid), JavaScript, Canvas e SVG, Git e GitHub.

## Autor
Yan Braga de Andrade