function toggleContraste() {
    // Adiciona ou remove a classe 'alto-contraste' do corpo da página
    document.body.classList.toggle('alto-contraste');
    
    // Salva a preferência do usuário no navegador
    const ativo = document.body.classList.contains('alto-contraste');
    localStorage.setItem('contraste', ativo);
}

// Verifica se o usuário já tinha deixado o contraste ativo antes
window.onload = () => {
    if (localStorage.getItem('contraste') === 'true') {
        document.body.classList.add('alto-contraste');
    }
};
