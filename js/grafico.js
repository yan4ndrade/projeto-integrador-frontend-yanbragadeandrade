const telaGrafico = document.getElementById('grafico-habilidades');
const ctxGrafico = telaGrafico.getContext('2d');
const nomesGrafico = ['HTML', 'CSS', 'JS', 'Git', 'GitHub'];
const niveisGrafico = [90, 70, 40, 60, 50];
const coresGrafico = ['#2E75B6', '#FF8C00', '#107C41', '#7B3FA0', '#C2410C'];
const escalaGrafico = 1.8; 
let alturaAtual = 0;
function desenharGrafico() {
  ctxGrafico.clearRect(0, 0, telaGrafico.width, telaGrafico.height);
  alturaAtual += 2;
  niveisGrafico.forEach((nivel, i) => {
    const altura = Math.min(alturaAtual, nivel * escalaGrafico);
    const x = 20 + i * 75;
    ctxGrafico.fillStyle = coresGrafico[i];
    ctxGrafico.fillRect(x, 190 - altura, 55, altura);
    ctxGrafico.fillStyle = '#1E293B';
    ctxGrafico.font = '12px Arial';
    ctxGrafico.fillText(nomesGrafico[i], x, 208);
  });
  if (alturaAtual < Math.max(...niveisGrafico) * escalaGrafico) {
    requestAnimationFrame(desenharGrafico);
  }
}
desenharGrafico();