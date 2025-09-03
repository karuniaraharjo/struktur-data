// Operator Aritmatika
console.log("Operator Aritmatika:");
let a = 10;
let b = 5;
console.log(`a = ${a}, b = ${b}`);
console.log(`a + b = ${a+b}`); // Penjumlahan
console.log(`a - b = ${a-b}`); // Pengurangan
console.log(`a * b = ${a*b}`); // Perkalian
console.log(`a / b = ${a/b}`); // Pembagian
console.log(`a % b = ${a%b}`); // Modulus
console.log(`a ** b = ${a**b}`); // Pangkat

// Operator Penugasan
console.log("\nOperator Penugasan:");
let c = 10;
console.log(`c = ${c}`);
c += 5; // c = c + 5
console.log(`c += 5 -> c = ${c}`);
c -= 3; // c = c - 3
console.log(`c -= 3 -> c = ${c}`);
c *= 2; // c = c * 2
console.log(`c *= 2 -> c = ${c}`);
c /= 4; // c = c / 4
console.log(`c /= 4 -> c = ${c}`);
c %= 4; // c = c % 4
console.log(`c %= 4 -> c = ${c}`);
c **= 2; // c = c ** 2
console.log(`c **= 2 -> c = ${c}`);

// Operator Perbandingan
console.log("\nOperator Perbandingan:");
let d = 10;
let e = 5;
console.log(`d = ${d}, e = ${e}`);
console.log(`d == '10' -> ${d == "10"}`); // Sama dengan
console.log(`d === '10' -> ${d === "10"}`); // Identik
console.log(`d != e -> ${d != e}`); // Tidak sama dengan
console.log(`d !== '10' -> ${d !== "10"}`); // Tidak identik
console.log(`d > e -> ${d > e}`); // Lebih besar
console.log(`d < e -> ${d < e}`); // Lebih kecil
console.log(`d >= 10 -> ${d >= 10}`); // Lebih besar atau sama dengan
console.log(`d <= 10 -> ${d <= 10}`); // Lebih kecil atau sama dengan

// Operator Logika
console.log("\nOperator Logika:");
let f = true;
let g = false;
console.log(`f = ${f}, g = ${g}`);
console.log(`f && g -> ${f && g}`); // AND
console.log(`f || g -> ${f || g}`); // OR
console.log(`!g -> ${!g}`); // NOT

// Operator Bitwise
console.log("\nOperator Bitwise:");
let h = 5; // 0101
let i = 3; // 0011
console.log(`h = ${h} (0101), i = ${i} (0011)`);
console.log(`h & i -> ${h & i} (0001)`); // AND
console.log(`h | i -> ${h | i} (0111)`); // OR
console.log(`h ^ i -> ${h ^ i} (0110)`); // XOR
console.log(`~h -> ${~h} (..1010)`); // NOT
console.log(`h << 1 -> ${h << 1} (1010)`); // Left Shift
console.log(`h >> 1 -> ${h >> 1} (0010)`); // Right Shift