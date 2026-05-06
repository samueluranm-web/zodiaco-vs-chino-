let enemigoNom = ""
let caballeroNom = ""
let dificultad = 0
let fase = ""
// --- JUEGO: ZODIACO VS HORÓSCOPO CHINO ---
scene.setBackgroundColor(0)
game.splash("Habla con el Oráculo")
// Sprite temporal del Oráculo (puedes cambiarlo por tu Pixel Art)
let oraculo = sprites.create(img`
    . . . . . f f f f f . . . . . 
    . . . f f 5 5 5 5 5 f f . . . 
    . . f 5 5 5 5 5 5 5 5 5 f . . 
    . f 5 5 f f f f f f f 5 5 f . 
    . f 5 f f f f f f f f f 5 f . 
    . f 5 f f f f f f f f f 5 f . 
    . f 5 f f f f f f f f f 5 f . 
    . . f 5 5 5 5 5 5 5 5 5 f . . 
    . . . f f f f f f f f f . . . 
    `, SpriteKind.Player)
// --- ENTRADA DE DATOS (REPASO DE CLASE) ---
let dia = game.askForNumber("¿Qué día naciste?", 2)
let mes = game.askForNumber("¿En qué mes (1-12)?", 2)
let anio = game.askForNumber("¿En qué año?", 4)
// --- 1. CÁLCULO DE EDAD Y FASE (LÓGICA FIZZBUZZ) ---
// Asumiendo que estamos en 2026
let edad = 2026 - anio
// <--- AQUÍ ESTÁ LO QUE FALTABA
game.splash("Tienes " + edad + " años")
if (edad < 12) {
    fase = "un Niño"
    dificultad = 1
} else if (edad >= 12 && edad <= 18) {
    fase = "un Adolescente"
    dificultad = 2
} else if (edad >= 19 && edad <= 30) {
    fase = "un Joven"
    dificultad = 3
} else {
    fase = "un Adulto"
    dificultad = 4
}
game.splash("Eres " + fase, "Dificultad Nivel: " + dificultad)
if (mes == 3 && dia >= 21 || mes == 4 && dia <= 19) {
    caballeroNom = "Aries"
} else if (mes == 4 && dia >= 20 || mes == 5 && dia <= 20) {
    caballeroNom = "Tauro"
} else if (mes == 5 && dia >= 21 || mes == 6 && dia <= 20) {
    caballeroNom = "Geminis"
} else if (mes == 6 && dia >= 21 || mes == 7 && dia <= 22) {
    caballeroNom = "Cancer"
} else if (mes == 7 && dia >= 23 || mes == 8 && dia <= 22) {
    caballeroNom = "Leo"
} else if (mes == 8 && dia >= 23 || mes == 9 && dia <= 22) {
    caballeroNom = "Virgo"
} else if (mes == 9 && dia >= 23 || mes == 10 && dia <= 22) {
    caballeroNom = "Libra"
} else if (mes == 10 && dia >= 23 || mes == 11 && dia <= 21) {
    caballeroNom = "Escorpio"
} else if (mes == 11 && dia >= 22 || mes == 12 && dia <= 21) {
    caballeroNom = "Sagitario"
} else if (mes == 12 && dia >= 22 || mes == 1 && dia <= 19) {
    caballeroNom = "Capricornio"
} else if (mes == 1 && dia >= 20 || mes == 2 && dia <= 18) {
    caballeroNom = "Acuario"
} else {
    caballeroNom = "Piscis"
}
game.splash("Tu Caballero: " + caballeroNom)
// --- 3. DETERMINAR ENEMIGO CHINO (MÓDULO %) ---
let resto = anio % 12
if (resto == 4) {
    enemigoNom = "Rata"
} else if (resto == 5) {
    enemigoNom = "Buey"
} else if (resto == 6) {
    enemigoNom = "Tigre"
} else if (resto == 7) {
    enemigoNom = "Conejo"
} else if (resto == 8) {
    enemigoNom = "Dragon"
} else if (resto == 9) {
    enemigoNom = "Serpiente"
} else if (resto == 10) {
    enemigoNom = "Caballo"
} else if (resto == 11) {
    enemigoNom = "Cabra"
} else if (resto == 0) {
    enemigoNom = "Mono"
} else if (resto == 1) {
    enemigoNom = "Gallo"
} else if (resto == 2) {
    enemigoNom = "Perro"
} else {
    enemigoNom = "Cerdo"
}
game.splash("Tu enemigo: " + enemigoNom)
// --- 4. INICIO DE LA BATALLA ---
oraculo.destroy()
game.splash("¡Prepárate para luchar!")
// Aquí se crearían los Sprites finales con el arte pixelart convertido
let jugador = sprites.create(img`
    . . . 
    `, SpriteKind.Player)
let enemigo = sprites.create(img`
    . . . 
    `, SpriteKind.Enemy)
jugador.setPosition(30, 60)
enemigo.setPosition(130, 60)
controller.moveSprite(jugador)
