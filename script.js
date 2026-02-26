const enterEmail = document.getElementById("email");
const enterName = document.getElementById("name");

// METODO POST
const btnClick = document.getElementById("add");

btnClick.addEventListener("click", (e) => {
  const elemento = e.preventDefault();
  if (enterName.value.trim() === "") {
    return;
  } // <-- impede o POST
  if (enterEmail.value.trim() === "") {
    return;
  }
  fetch("http://localhost:3000/usuarios", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      nome: enterName.value,
      email: enterEmail.value,
    }),
  })
    .then((response) => response.json())
    .then((dados) => {
      const li = document.createElement("li");
      li.innerHTML = `${dados.nome}`;
      const ul = document.querySelector("ul");

      //criando o botão com a opção delete
      const btnDel = document.createElement("button");
      btnDel.textContent = "X";
      btnDel.classList.add("btnDelete"); // aplica o CSS
      btnDel.addEventListener("click", () => {
        fetch(`http://localhost:3000/usuarios/${dados.id}`, {
          method: "DELETE",
        });
        li.remove(); // remove da tela
      });

      //cria os botoes
      ul.appendChild(li);
      li.appendChild(btnDel);

      // opcional: limpar inputs
      enterName.value = "";
      enterEmail.value = "";
    });
});

//METODO GET

fetch("http://localhost:3000/usuarios")
  .then((response) => response.json())
  .then((dados) => {
    dados.forEach((element) => {
      const li = document.createElement("li");
      li.innerHTML = `${element.nome} `;
      const ul = document.querySelector("ul");

      //criando o botão com a opção delete
      const btnDel = document.createElement("button");
      btnDel.textContent = "X";
      btnDel.classList.add("btnDelete"); // aplica o CSS
      btnDel.addEventListener("click", () => {
        fetch(`http://localhost:3000/usuarios/${element.id}`, {
          method: "DELETE",
        });
        li.remove(); // remove da tela
      });

      //cria os botoes
      ul.appendChild(li);
      li.appendChild(btnDel);
    });
  });
