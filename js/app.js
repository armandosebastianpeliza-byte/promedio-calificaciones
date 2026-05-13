// Generar 12 campos de input al cargar la página
window.onload = function() {
    const container = document.getElementById('notasContainer');
    for (let i = 0; i < 12; i++) {
        container.innerHTML += '<label>Estudiante ' + (i + 1) + ':</label>' +
            '<input type="number" id="nota' + i + '" min="0" max="10" step="0.1" placeholder="Nota 0-10">';
    }
};

function calcular() {
    let notas = [];
    let suma = 0;
    let aprobados = 0;
    let reprobados = 0;
    
    // 1. Ingresar notas en el vector
    for (let i = 0; i < 12; i++) {
        let nota = parseFloat(document.getElementById('nota' + i).value);
        
        if (isNaN(nota) || nota < 0 || nota > 10) {
            alert('Error: Ingresa una nota válida entre 0 y 10 para el estudiante ' + (i + 1));
            return;
        }
        
        notas.push(nota);
        suma += nota;
        
        // 3. Contar aprobados y reprobados
        if (nota >= 7) {
            aprobados++;
        } else {
            reprobados++;
        }
    }
    
    // 2. Calcular promedio general
    let promedio = suma / 12;
    
    // 4. Mostrar resultados
    mostrarResultados(promedio, aprobados, reprobados, notas);
}

function mostrarResultados(promedio, aprobados, reprobados, notas) {
    const divResultado = document.getElementById('resultado');
    
    divResultado.innerHTML = '<h3>Resultados:</h3>' +
        '<p><strong>Promedio del curso:</strong> ' + promedio.toFixed(2) + '</p>' +
        '<p><strong>Estudiantes que aprobaron:</strong> ' + aprobados + '</p>' +
        '<p><strong>Estudiantes que reprobaron:</strong> ' + reprobados + '</p>' +
        '<p><strong>Notas ingresadas:</strong> [' + notas.join(', ') + ']</p>';
    
    divResultado.style.display = 'block';
}