
const PHONE_NUMBER = '5538998819973';

document.getElementById('formContato').addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const projeto = document.getElementById('projeto').value;
  const orcamento = document.getElementById('orcamento').value;
  const mensagem = document.getElementById('mensagem').value;

  const texto = `Olá! Tenho interesse em um desenvolvimento.\nNome: ${nome}\nProjeto: ${projeto}\nOrçamento: ${orcamento}\nMensagem: ${mensagem}`;
  const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
});

document.getElementById('btnDirect').addEventListener('click', () => {
  const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent('Olá! Tenho interesse em um desenvolvimento.')}`;
  window.open(url, '_blank');
});
