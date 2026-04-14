// copiar email
function copiarEmail() {
  const email = document.getElementById("email").innerText;
  navigator.clipboard.writeText(email);
  alert("Email copiado!");
}

// efeito digitação
const nomeTexto = "Paulo Cezar Padilha Dos Anjos";
let i = 0;

function digitar() {
  if (i < nomeTexto.length) {
    document.getElementById("nome").innerHTML += nomeTexto.charAt(i);
    i++;
    setTimeout(digitar, 100);
  }
}

// animação scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

// iniciar
window.onload = () => {
  digitar();
};