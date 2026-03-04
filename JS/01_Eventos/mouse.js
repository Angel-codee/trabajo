const caja = document.getElementById("caja");
const caja1 = document.querySelector("#caja");
caja.addEventListener("mouseover", function(){
    caja.style.backgroundColor = "orange";
});

caja.addEventListener("mouseout", function(){
    caja.style.backgroundColor = "gray";
});

const btn = document.getElementById("miBoton");

btn.addEventListener("click", function(){
    console.log("Accion ejecutada una sola vez");
}, { once: true });