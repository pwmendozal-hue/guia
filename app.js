function verInicio() {
  const texto = "Archivo externo app.js funcionando.";
  console.log(texto);
  document.getElementById("res-inicio").textContent = texto;
}

function verVariables() {
  const planBase = "Fibra 200";
  let velocidadMbps = 200;
  let activo = true;
  let observacion = null;
  let pendiente;

  velocidadMbps = 300;

  console.log({ planBase, velocidadMbps, activo, observacion, pendiente });
  document.getElementById("res-variables").innerHTML =
    `planBase: ${planBase} (${typeof planBase})<br>` +
    `velocidadMbps: ${velocidadMbps} (${typeof velocidadMbps})<br>` +
    `activo: ${activo} (${typeof activo})<br>` +
    `observacion: ${observacion}<br>` +
    `pendiente: ${pendiente} (${typeof pendiente})`;
}

function verAritmeticos() {
  let mensualidad = 25;
  let meses = 4;
  let total = mensualidad * meses;
  let conDescuento = total - 15;
  let mitad = conDescuento / 2;
  let resto = 10 % 3;
  let potencia = 2 ** 4;
  let contador = 5;
  contador++;
  let sumaUno = contador;
  contador--;

  console.log({ total, conDescuento, mitad, resto, potencia, sumaUno, contador });
  document.getElementById("res-aritmeticos").innerHTML =
    `total (*): ${total}<br>` +
    `conDescuento (-): ${conDescuento}<br>` +
    `mitad (/): ${mitad}<br>` +
    `resto (%): ${resto} | potencia (**): ${potencia}<br>` +
    `++: ${sumaUno} | --: ${contador}`;
}

function verLogicos() {
  let potenciaDbm = -18;
  let solvente = true;
  let corteZona = false;

  let servicioOk = (potenciaDbm >= -24 && potenciaDbm <= -12) && solvente;
  let revisarLinea = corteZona || (potenciaDbm < -24);
  let sinCorte = !corteZona;

  console.log({ servicioOk, revisarLinea, sinCorte });
  document.getElementById("res-logicos").innerHTML =
    `&& (servicioOk): ${servicioOk}<br>` +
    `|| (revisarLinea): ${revisarLinea}<br>` +
    `! (sinCorte): ${sinCorte}`;
}

function verCondicion() {
  const dbm = Number(document.getElementById("dbmInput").value);
  let estado = "";

  if (dbm >= -22 && dbm <= -12) {
    estado = "Señal normal";
  } else if (dbm < -22 && dbm >= -27) {
    estado = "Señal baja, revisar";
  } else {
    estado = "Fuera de rango";
  }

  console.log(dbm, "->", estado);
  document.getElementById("res-condiciones").textContent = `${dbm} dBm: ${estado}`;
}

function verSwitch() {
  const tipo = document.getElementById("tipoSelect").value;
  let respuesta = "";

  switch (tipo) {
    case "hogar":
      respuesta = "Atención residencial";
      break;
    case "pyme":
      respuesta = "Atención comercial";
      break;
    default:
      respuesta = "Tipo no especificado";
  }

  console.log(tipo, "->", respuesta);
  document.getElementById("res-switch").textContent = respuesta;
}

let equipos = ["Equipo 1", "Equipo 2", "Equipo 3"];
let nroExtra = 4;

function pintarEquipos() {
  let lista = [];
  for (let i = 0; i < equipos.length; i++) {
    lista.push(`[${i}] ${equipos[i]}`);
  }
  console.log("Array:", equipos, "Length:", equipos.length);
  document.getElementById("res-arrays").innerHTML =
    `Cantidad (.length): ${equipos.length}<br>` +
    `Primero [0]: ${equipos[0] || "ninguno"}<br>` +
    `Elementos: ${lista.join(", ") || "vacío"}`;
}

function agregarElemento() {
  equipos.push(`Eq ${nroExtra++}`);
  pintarEquipos();
}

function quitarElemento() {
  equipos.pop();
  pintarEquipos();
}

pintarEquipos();