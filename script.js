document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const message = document.getElementById('message');

    // Validação simples de exemplo
    if (user === "admin" && pass === "1234") {
        message.style.color = "green";
        message.textContent = "Login realizado com sucesso!";
    } else {
        message.style.color = "red";
        message.textContent = "Usuário ou senha incorretos.";
    }
});