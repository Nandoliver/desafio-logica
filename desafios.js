// 1. Soma de dois números
function soma(a, b) {
  return a + b;
}

// 2. Retornar o maior número
function maior(a, b) {
  return a > b ? a : b;
}

// 3. Média de três valores
function media(a, b, c) {
  return (a + b + c) / 3;
}

// 4. Inverter string
function inverter(str) {
  return str.split('').reverse().join('');
}

// 5. Fatorial
function fatorial(n) {
  if (n <= 1) return 1;
  return n * fatorial(n - 1);
}

// 6. Fibonacci
function fibonacci(n) {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// 7. Verificar número primo
function ehPrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
