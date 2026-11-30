
// Ejecutar: node tests/name-filter.test.js
const F = require("../assets/js/name-filter.js");
const OK = ["Mateo","Pedro","Concha","Conchita","María de la Concha","Cazorla","Dick","Ching","Fodor","Viadero","Hostin","Cono","Carajal","Fodé","Merdinger","Andrés Núñez","O'Connor","Jean-Luc","Estupiñán","Mireya","Ana Paula","Pijama","Scheidt","Putnam","Cocker","Assange","Shitij","Vergara","Pijuan","Hostos","Mariana","Marcos","Fuentes","Culebro","Pedroza","Ximena Ortiz","José Luis Pérez Hernández-López","Zoë Müller","Ñandú","Nigel","Cipriano","Caraballo","Montserrat","Dickinson","Peña","Salopeta".replace("peta","pa")];
const BAD = ["puto","Puta madre","h1j0 de puta","f u c k","chingaaaa","MIERDA","hijodeputa","sh!t","pvt0","p.u.t.o","c a b r o n","fuuuck","Pendejo","pendeja","chingatumadre","sonofabitch","motherfucker","Scheisse","Putain","Vaffanculo","Filho da puta","Hurensohn","Connard","Stronzo","Caralho","p3nd3j0","m1erd4","Asshole","Bitch","Cunt"];
const SHORT = ["", " ", "a", "x".repeat(41), "12345", "😀😀", "--", "ana<script>", "mm", "eh eh", "tipo osea"];
let fail = 0;
OK.forEach(n => { const e = F.validate(n); if (e) { fail++; console.log("FALLO (debía pasar):", n, "->", e); } });
BAD.forEach(n => { if (!F.validate(n)) { fail++; console.log("FALLO (debía bloquear):", n); } });
SHORT.forEach(n => { if (!F.validate(n)) { fail++; console.log("FALLO (debía rechazar):", JSON.stringify(n)); } });
if (F.display("  José   Núñez ") !== "JOSE NUNEZ") { fail++; console.log("FALLO display"); }
if (F.validate("Pérez", "apellido")) { fail++; console.log("FALLO (apellido válido bloqueado)"); }
if (!F.validate("puto", "apellido")) { fail++; console.log("FALLO (apellido grosero permitido)"); }
if (F.validate("", "apellido") !== "Escribe tu apellido para confirmar.") { fail++; console.log("FALLO mensaje apellido"); }
console.log(`${OK.length} legítimos, ${BAD.length} bloqueados, ${SHORT.length} inválidos -> ${fail ? fail + " fallos" : "todo bien"}`);
process.exit(fail ? 1 : 0);
