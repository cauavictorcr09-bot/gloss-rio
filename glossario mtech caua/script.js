function realizarPesquisa() {
  // 1. Pega o texto digitado
  const termo = document.getElementById('achar').value.toLowerCase();
  
  // 2. Tenta encontrar um elemento com esse ID
  const elementoDestino = document.getElementById(termo);

  // 3. Se encontrar, rola até ele
  if (elementoDestino) {
    elementoDestino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Opcional: Destacar o resultado encontrado
    elementoDestino.style.backgroundColor = 'violet';
  } else {
    alert('Resultado não encontrado');
  }
}