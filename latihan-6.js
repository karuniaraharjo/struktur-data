// Menyimpan nilai ujian dalam array
let nilaiUjian = [];

for (let i = 0; i < 3; i++) {
    nilaiUjian[i] = i*5 + 70;
}

// Menghitung total nilai
let total = 0;
for (let i = 0; i < nilaiUjian.length; i++) {
    total += nilaiUjian[i];
}

// Menghitung rata-rata
let rataRata = total / nilaiUjian.length;

// Menampilkan rata-rata
console.log("Nilai ujian: " + nilaiUjian);
console.log("Rata-rata nilai ujian: " + rataRata);