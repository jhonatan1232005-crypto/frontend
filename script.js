// Navegación - cambia de sección sin recargar la página
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.seccion').forEach(s=>s.classList.remove('activa'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.seccion).classList.add('activa');
  });
});

// Función de saludo
function saludar(){
  document.getElementById('mensaje').innerText = "¡Hola! Gracias por visitar mi página. Ya aprendí Front-End.";
}

// Función de contacto
function enviar(){
  let nombre = document.getElementById('nombre').value;
  document.getElementById('respuesta').innerText = "Gracias " + nombre + ", tu mensaje fue enviado correctamente.";
}
