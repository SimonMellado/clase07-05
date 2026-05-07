// Función que calcula el promedio
function calcularPromedio(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

// Capturamos los elementos del HTML
const btn = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");
const porcentaje = document.getElementById("porcentaje")

// Cuando el usuario hace click en el botón
btn.addEventListener("click", function() {
  // Leemos los valores y los convertimos a número

    const n1 = parseFloat(document.getElementById("nota1").value);
    const n2 = parseFloat(document.getElementById("nota2").value);
    const n3 = parseFloat(document.getElementById("nota3").value);

  // Validamos que se hayan ingresado
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    resultado.textContent = "Debes ingresar las tres notas";
    return;
  }
    
  if (n1 <= 0 || n1 > 7 || n2 <= 0 || n2 > 7 || n3 <= 0 || n3 > 7) {
    resultado.textContent = "Debes ingresar notas en un rango de 1.0 hasta 7.0";
    return;
  }
  // Porcentaje
    const p1 = parseFloat(document.getElementById("porc1").value);
    const p2 = parseFloat(document.getElementById("porc2").value);
    const p3 = parseFloat(document.getElementById("porc3").value);

    if (isNaN(p1) || isNaN(p2) || isNaN(p3)) {
    porcentaje.textContent = "Debes ingresar los 3 porcentajes";
    return;
  }

  // Llamamos a la función
  const promedio = calcularPromedio(n1, n2, n3);

  // Mostramos el resultado
  const estado = promedio >= 4.0 ? "Aprobado" : "Reprobado";
  resultado.textContent = `Promedio: ${promedio.toFixed(1)} — ${estado}`;
});