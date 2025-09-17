

var usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

document.getElementById('form-cadastro').addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    
    var Lista_nome = document.getElementById('nome').value;
    var Lista_email = document.getElementById('emailC').value;  
    var Lista_senha = document.getElementById('senhaC').value;
    var Lista_cargo = document.getElementById('cargo').value; 
  

    const usuarioExistente = usuarios.find(usuario => usuario.email === Lista_email);
    if (usuarioExistente) {
        alert('Usuário já cadastrado!');
    } else {
        usuarios.push({ email: Lista_email, senha: Lista_senha, cargo: Lista_cargo, nome: Lista_nome });
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        alert('Usuário cadastrado com sucesso!');
        document.getElementById('form-cadastro').reset();
    }
});


// document.getElementById('form-cadastro').addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const nome = document.getElementById('nome').value;
//     const email = document.getElementById('emailC').value;
//     const senha = document.getElementById('senhaC').value;
//     const cargo = document.getElementById('cargo').value;

//     try {
//         const resposta = await fetch("http://localhost:3000/cadastro", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ nome, email, senha, cargo })
//         }).then(res => res.json());

//         alert(resposta.msg);
//         if (resposta.sucesso) {
//             document.getElementById('form-cadastro').reset();
//         }
//     } catch (erro) {
//         alert("Erro ao conectar com o servidor: " + erro.message);
//     }
// });


