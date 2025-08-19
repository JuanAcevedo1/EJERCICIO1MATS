// 1.calcula el área de un circulo dado su radio

function areaCirculo(r) {
    var resultado = Math.PI * Math.pow(r, 2);
    return resultado;
}
// Ejemplo de uso}

console.log(("El area de un circulo es :"), areaCirculo(5));

// 2.Encontar la hipotenusa de un triangulo rectangulo
function hipotenusa(a, b) {
    var resultado = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
    return resultado;
}
// Ejemplo de uso
const a = 5;
const b = 5;
const c = hipotenusa(a, b);

console.log("La hipotenusa de un triángulo es:", c) ;

// 3. Convertir grados a radianes

function gradosARadianes(grados) {
    var resultado = grados * (Math.PI / 180);
    return resultado;
}
// Ejemplo de uso
const grados = 45;
const radianes = gradosARadianes(grados);
console.log("180 grados en radianes es:", radianes);

// 4. Calcula seno y cosesno de un angulo en grados
function senoCoseno(grados) {
    var radianes = grados * (Math.PI / 180);
    var seno = Math.sin(radianes);
    var coseno = Math.cos(radianes);
    return {seno: seno, coseno: coseno} ;
}

// Ejemplo de uso
const angulo = 30;
const resultado = senoCoseno(angulo);
console.log("El seno y coseno de", angulo, "grados es:", resultado)

// 5. Calcular la distancia recorrida por un objeto en caida libre

function distanciaCaidaLibre(tiempo) {
    var gravedad = 9.81; 
    var distancia = 0.5 * gravedad * Math.pow(tiempo, 2);
    return distancia;
}

// Ejemplo de uso

const tiempoCaida = 5;
const distanciaCaida = distanciaCaidaLibre(tiempoCaida);
console.log("La distancia recorrida por un objeto en caída libre durante", tiempoCaida, "segundos es:", distanciaCaida, "metros");

// 6. Calcular el volumen de una esfera

function volumenEsfera(radio) {
    var volumen = (4/3) * Math.PI * Math.pow(radio, 3);
    return volumen;
}

// Ejemplo de uso
let radioEsfera = 8;
let volumen = volumenEsfera(radioEsfera);
console.log("El volumen de una esfera con radio", radioEsfera, "es:", volumen);

// 7. Calcular la distacia entre dos puntos en un plano

function distanciaEntrePuntos(x1, y1, x2, y2) {
    var distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    return distancia;
}
// Ejemplo de uso

let x1 = 11, y1 = -6, x2 = 4, y2 = -8;
let distanciaPuntos = distanciaEntrePuntos(x1, y1, x2, y2);
console.log("7. La distancia entre los puntos (", x1, ",", y1, ")y (", x2, ",", y2, ") es:", distanciaPuntos);

// 8. Calcular la eneria cinética de un objeto

function energiaCinetica(masa, velocidad) {
    var energia = 0.5 * masa * Math.pow(velocidad, 2);
    return energia;
}
// Ejemplo de uso
let masaObjeto = 30;
let velocidadObjeto = 25;
let energia = energiaCinetica(masaObjeto, velocidadObjeto);
console.log("8.La energía cinética de un objeto con masa", masaObjeto, "Kg y velocidad", velocidadObjeto, "m/s es:", energia, "Joules");

// 9. calcular el area de un rectagunlo conociendo su diagonal y su lado
function areaRectangulo(diagonal, lado) {
    var otroLado = Math.sqrt(Math.pow(diagonal, 2) - Math.pow(lado, 2));
    var area = lado * otroLado;
    return area;
}

// Ejemplo de uso

let diagonalRectangulo = 30;
let ladoRectangulo = 9;
let area = areaRectangulo(diagonalRectangulo, ladoRectangulo);
console.log("9. El área de un rectángulo con diagonal", diagonalRectangulo, "cm y el lado del rectangulo de", ladoRectangulo, "es:", area);

// 10. Calcular el area de un triangulo conociendo sus tres lados (heron)
function areaTrianguloHeron(a, b, c) {
    var s = (a + b + c) / 2; 
    var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    return area;
}

// Ejemplo de uso

let ladoA = 9, ladoB = 8, ladoC = 5;
let areaTriangulo = areaTrianguloHeron(ladoA, ladoB, ladoC);
console.log("10. El área de un triángulo con lados", ladoA, ",", ladoB, "y", ladoC, "es:", areaTriangulo);