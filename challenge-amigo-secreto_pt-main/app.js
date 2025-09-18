let amigos = [];

function adicionarAmigo() {
  const input = document.getElementById('amigo');
  const nome = input.value.trim(); 

  if (nome === '') {
    alert('Por favor, insira um nome.');
    return; 
  }

  amigos.push(nome);

  alert(`${nome} adicionado!`);

  input.value = '';
}
function atualizarLista() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = '';
  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement('li');
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}
function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Nenhum nome foi adicionado para o sorteio.');
    return;
  }
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indiceAleatorio];
  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `<li>🎉 O amigo secreto é: <strong>${amigoSorteado}</strong>!</li>`;
}
