function calcularPromedio() {
  let suma = 0, i = 1;
  while (i <= 4) {
    let nota = parseFloat(prompt(`Ingrese la calificación ${i}:`));
    if (!isNaN(nota)) {
      suma += nota;
      i++;
    } else {
      alert("Ingrese un número válido.");
    }
  }
  let promedio = suma / 4;
  alert(`Promedio: ${promedio.toFixed(2)}\nEstado: ${promedio >= 61 ? "Aprobado" : "Reprobado"}`);
}