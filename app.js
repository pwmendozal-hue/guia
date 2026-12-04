function probarPrevia() {
  const msg = "Enlace con app.js activo.";
  console.log(msg);
  document.getElementById("res-previa").textContent = msg;
}

function probarVariables() {
  const servicio = "Fibra óptica";
  let megas = 100;
  let activo = true;
  let nota = null;
  let sinDato;

  megas = 200;

  console.log({ servicio, megas, activo, nota, sinDato });
  document.getElementById("res-variables").innerHTML =
    `servicio: ${servicio} (${typeof servicio})<br>` +
    `megas: ${megas} (${typeof megas})<br>` +
    `activo: ${activo} (${typeof activo})<br>` +
    `nota: ${nota}<br>` +
    `sinDato: ${sinDato} (${typeof sinDato})`;
}

function probarAritmeticos() {
  let tarifa = 20;
  let meses = 3;
  let total = tarifa * meses;
  let rebaja = total - 5;
  let promedio = (rebaja / 3).toFixed(2);
  let residuo = 7 % 2;
  let potencia = 2 ** 3;
  let x = 4;
  x++;
  let inc = x;
  x--;

  console.log({ total, rebaja, promedio, residuo, potencia, inc, dec: x });
  document.getElementById("res-aritmeticos").innerHTML =
    `total (*): ${total} | rebaja (-): ${rebaja}<br>` +
    `promedio (/): ${promedio} | residuo (%): ${residuo}<br>` +
    `potencia (**): ${potencia} | ++: ${inc} | --: ${x}`;
}

function probarLogicos() {
  let senal = -17;
  let alDia = true;
  let falla = false;

  let ok = (senal >= -24 && senal <= -12) && alDia;
  let alerta = falla || (senal < -25);
  let sinFalla = !falla;

  console.log({ ok, alerta, sinFalla });
  document.getElementById("res-logicos").innerHTML =
    `&& (ok): ${ok}<br>` +
    `|| (alerta): ${alerta}<br>` +
    `! (sinFalla): ${sinFalla}`;
}

function probarCondicion() {
  const dbm = Number(document.getElementById("inputCond").value);
  let mensaje = "";

  if (dbm >= -22 && dbm <= -12) {
    mensaje = "Nivel adecuado";
  } else if (dbm < -22 && dbm >= -27) {
    mensaje = "Nivel bajo";
  } else {
    mensaje = "Nivel crítico";
  }

  console.log(dbm, "->", mensaje);
  document.getElementById("res-condiciones").textContent = `${dbm}: ${mensaje}`;
}

function probarSwitch() {
  const opcion = document.getElementById("selectSwitch").value;
  let texto = "";

  switch (opcion) {
    case "basico":
      texto = "Plan inicial";
      break;
    case "intermedio":
      texto = "Plan intermedio";
      break;
    default:
      texto = "Sin categoría";
  }

  console.log(opcion, "->", texto);
  document.getElementById("res-switch").textContent = texto;
}

let lista = ["Uno", "Dos", "Tres"];
let cont = 4;

function mostrarArray() {
  let items = [];
  for (let i = 0; i < lista.length; i++) {
    items.push(`[${i}] ${lista[i]}`);
  }
  console.log("Array:", lista, "Length:", lista.length);
  document.getElementById("res-arrays").innerHTML =
    `.length: ${lista.length} | [0]: ${lista[0] || "vacío"}<br>` +
    `${items.join(", ") || "Sin elementos"}`;
}

function pushArray() {
  lista.push(`Item ${cont++}`);
  mostrarArray();
}

function popArray() {
  lista.pop();
  mostrarArray();
}

mostrarArray();
function quitarElemento() {
  equipos.pop();
  pintarEquipos();
}

pintarEquipos();
