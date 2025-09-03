let nilaiMahasiswa = 85;
let grade;
let keterangan;

if (nilaiMahasiswa >= 90) {
    grade = 'A';
    keterangan = 'Lulus dengan Sangat Baik';
} else if (nilaiMahasiswa >= 80) {
    grade = 'B';
    keterangan = 'Lulus dengan Baik';
} else if (nilaiMahasiswa >= 70) {
    grade = 'C';
    keterangan = 'Lulus dengan Cukup';
} else if (nilaiMahasiswa >= 60) {
    grade = 'D';
    keterangan = 'Lulus dengan Kurang';
} else {
    grade = 'E';
    keterangan = 'Tidak Lulus';
}

console.log(`nilai : ${nilaiMahasiswa}`);
console.log(`Grade : ${grade} → ${keterangan}`);