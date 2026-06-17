document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formulario");
    const resultado = document.getElementById("resultado");

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        // Pegando os valores
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const idade = document.getElementById("idade").value.trim();
        const curso = document.getElementById("curso").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        // Validação
        if (
            nome === "" ||
            email === "" ||
            telefone === "" ||
            idade === "" ||
            curso === ""
        ) {
            alert("Preencha todos os campos obrigatórios!");
            return;
        }

        // Validação do e-mail
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexEmail.test(email)) {
            alert("Digite um e-mail válido!");
            return;
        }

        // Validação do telefone
        const regexTelefone = /^[0-9()\-\s]{10,15}$/;

        if (!regexTelefone.test(telefone)) {
            alert("Digite um telefone válido!");
            return;
        }

        // Validação da idade
        if (idade < 10 || idade > 120) {
            alert("Informe uma idade válida.");
            return;
        }

        // Exibe os dados
        resultado.style.display = "block";

        resultado.innerHTML = `
            <h2>Cadastro realizado com sucesso! 🎉</h2>

            <p><strong>Nome:</strong> ${nome}</p>

            <p><strong>E-mail:</strong> ${email}</p>

            <p><strong>Telefone:</strong> ${telefone}</p>

            <p><strong>Idade:</strong> ${idade} anos</p>

            <p><strong>Curso:</strong> ${curso}</p>

            <p><strong>Mensagem:</strong><br>${mensagem || "Nenhuma mensagem informada."}</p>
        `;

        formulario.reset();

        resultado.scrollIntoView({
            behavior: "smooth"
        });

    });

});