function calculateCircle() {
    const radius = parseFloat(document.getElementById('circleRadius').value);
    if (isNaN(radius) || radius <= 0) {
        alert('Please enter a valid radius');
        return;
    }
    const area = Math.PI * radius * radius;
    showResult('circleResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateSquare() {
    const side = parseFloat(document.getElementById('squareSide').value);
    if (isNaN(side) || side <= 0) {
        alert('Please enter a valid side length');
        return;
    }
    const area = side * side;
    showResult('squareResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateTriangle() {
    const base = parseFloat(document.getElementById('triangleBase').value);
    const height = parseFloat(document.getElementById('triangleHeight').value);
    if (isNaN(base) || isNaN(height) || base <= 0 || height <= 0) {
        alert('Please enter valid base and height');
        return;
    }
    const area = 0.5 * base * height;
    showResult('triangleResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateParallelogram() {
    const base = parseFloat(document.getElementById('parallelogramBase').value);
    const height = parseFloat(document.getElementById('parallelogramHeight').value);
    if (isNaN(base) || isNaN(height) || base <= 0 || height <= 0) {
        alert('Please enter valid base and height');
        return;
    }
    const area = base * height;
    showResult('parallelogramResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateRhombus() {
    const d1 = parseFloat(document.getElementById('rhombusD1').value);
    const d2 = parseFloat(document.getElementById('rhombusD2').value);
    if (isNaN(d1) || isNaN(d2) || d1 <= 0 || d2 <= 0) {
        alert('Please enter valid diagonal lengths');
        return;
    }
    const area = 0.5 * d1 * d2;
    showResult('rhombusResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateTrapezium() {
    const a = parseFloat(document.getElementById('trapeziumA').value);
    const b = parseFloat(document.getElementById('trapeziumB').value);
    const h = parseFloat(document.getElementById('trapeziumH').value);
    if (isNaN(a) || isNaN(b) || isNaN(h) || a <= 0 || b <= 0 || h <= 0) {
        alert('Please enter valid values');
        return;
    }
    const area = 0.5 * (parseFloat(a) + parseFloat(b)) * h;
    showResult('trapeziumResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateCyclic() {
    const a = parseFloat(document.getElementById('cyclicA').value);
    const b = parseFloat(document.getElementById('cyclicB').value);
    const c = parseFloat(document.getElementById('cyclicC').value);
    const d = parseFloat(document.getElementById('cyclicD').value);
    if (isNaN(a) || isNaN(b) || isNaN(c) || isNaN(d) || a <= 0 || b <= 0 || c <= 0 || d <= 0) {
        alert('Please enter valid side lengths');
        return;
    }
    const s = (parseFloat(a) + parseFloat(b) + parseFloat(c) + parseFloat(d)) / 2;
    const area = Math.sqrt((s - a) * (s - b) * (s - c) * (s - d));
    showResult('cyclicResult', `Area: ${area.toFixed(2)} square units`);
}

function calculateBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const height = parseFloat(document.getElementById('bmiHeight').value);
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert('Please enter valid weight and height');
        return;
    }
    const bmi = weight / (height * height);
    let category = '';
    if (bmi < 18.5) category = '(Underweight)';
    else if (bmi < 25) category = '(Normal weight)';
    else if (bmi < 30) category = '(Overweight)';
    else category = '(Obese)';
    showResult('bmiResult', `BMI: ${bmi.toFixed(2)} ${category}`);
}

function showResult(elementId, text) {
    const resultElement = document.getElementById(elementId);
    resultElement.textContent = text;
    resultElement.classList.add('show');
}