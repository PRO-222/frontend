document.getElementById('igual')
.addEventListener('click', function() {
var n1 = parseFloat(document.getElementById('num1').value);
var n2 = parseFloat(document.getElementById('num2').value);
var op = document.getElementById('operacion').value;
var res = 0;
switch (op) {
case 'suma': res = n1 + n2; break;
case 'resta': res = n1 - n2; break;
case 'mult': res = n1 * n2; break;
case 'div': res = n1 / n2; break;
}
document.getElementById('resultado').value = res;
});
