console.log("JavaScript conectado correctamente");
//Ejercicio 1 de Vaiables//

const nombreUsuario = "Rodrigo";//uso constante para el nombre de usuario ya que no va a cambiar//
let contadorDeMensajes = 0;//uso let para el contador de mensajes ya que va a cambiar//
const precioDeProducto = 100.50;//uso const para el precio de producto ya que no va a cambiar//
let puntajeDeJuego = 500;//uso let para el puntaje de juego ya que va a cambiar//

console.log("Nombre de usuario:", nombreUsuario);
console.log("Contador de mensajes:", contadorDeMensajes);
console.log("Precio de producto:", precioDeProducto);
console.log("Puntaje de juego:", puntajeDeJuego);

//Ejercicio 2 Funciones//
//usando
function saludarUsuario(nombre) {
    console.log("¡Hola, " + nombre + "! Bienvenido al sistema.");
}
saludarUsuario("Rodrigo");

function saludarUsuario(nombre) {
    console.log(`¡Hola, ${nombre}! Bienvenido al sistema.`);
}
saludarUsuario("Barbara");

function saludarUsuario(nombre) {
    console.log(`¡Hola, ${nombre}! Bienvenido al sistema.`);
}
saludarUsuario("Juan");
