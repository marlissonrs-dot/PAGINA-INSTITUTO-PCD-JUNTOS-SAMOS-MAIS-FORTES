function lerConteudo() {
    // Cancela qualquer fala que esteja ocorrendo
    window.speechSynthesis.cancel();

    // Seleciona o texto do conteúdo principal
    const textoParaLer = document.getElementById('conteudo-principal').innerText;
    
    // Cria a "voz"
    const mensagem = new SpeechSynthesisUtterance(textoParaLer);
    mensagem.lang = 'pt-BR'; // Define o idioma como Português
    mensagem.rate = 1.2;     // Velocidade da fala (um pouco mais rápido)

    // Inicia a leitura
    window.speechSynthesis.speak(mensagem);
}
