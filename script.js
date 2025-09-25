const usuarioVal = "JimenaS";
const contraVal = "patitosconpatas";

document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const contra = document.getElementById("contra").value;
  const error = document.getElementById("error");

  if (usuario === usuarioVal && contra === contraVal) {

    localStorage.setItem("usuarioLogueado", usuario);

    window.location.href = "bienvenida.html";
  } else {
    error.textContent = "Su contraseña o usuario es incorrecto.";
  }
});