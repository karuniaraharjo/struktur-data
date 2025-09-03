// Membuat array dengan cara literal
var buah = ["Apel", "Mangga", "Pisang", "Jeruk"];
console.log("Daftar Buah:", buah);

// Membuat array dengan constructor
var angka = new Array(10, 20, 30, 40, 50);
console.log("Daftar Angka:", angka);

//membuat array dari string
var sentence = "the quick brown fox jumped over the lazy dog";
var words = sentence.split(" ");
for (var i = 0; i < words.length; ++i) {
  console.log("word " + i + ": " + words[i]);
}

// Membuat array ddengan assignment statment
var nums = [];
for (var i = 0; i < 100; ++i) {
  nums[i] = i + 1;
}
console.log(nums);

var buah = ["Apel", "Mangga", "Pisang", "Jeruk"];
// MENGAKSES ELEMEN ARRAY
console.log("Buah pertama:", buah[0]);
console.log("Buah terakhir:", buah[buah.length - 1]);

var buahs = ["Apel", "Mangga", "Pisang", "Jeruk"];
// MENAMBAH DAN MENGHAPUS ELEMEN
buah.push("Semangka"); // Tambah di akhir
console.log("Setelah push:", buah);
buah.unshift("Durian"); // Tambah di awal
console.log("Setelah unshift:", buah);
buah.pop(); // Hapus elemen terakhir
console.log("Setelah pop:", buah);
buah.shift(); // Hapus elemen pertama
console.log("Setelah shift:", buah);

var nums = [1, 2, 3, 7, 8, 9];
nums.splice(3, 0, 5, 6);
console.log(nums);
var warna = ["merah", "kuning", "hijau"];
warna.splice(1, 1, "biru");
console.log(warna);
var itDiv = [
  "Mike",
  "Clayton",
  "Terrill",
  "Raymond",
  "Cynthia",
  "Danny",
  "Jennifer",
];
var dmpDept = itDiv.splice(3, 3);
var cisDept = itDiv;
console.log(dmpDept); // Raymond,Cynthia,Danny
console.log(cisDept); // Mike,Clayton,Terrill,Jennifer

var buah = ["Apel", "Mangga", "Pisang", "Jeruk"];
// MENCARI ELEMEN
console.log("Index Pisang:", buah.indexOf("Pisang")); // 2
console.log("Apakah ada Mangga?", buah.includes("Mangga"));
// true
// MENCARI ELEMEN DENGAN 2 VARIBEL
var names = [
  "David",
  "Mike",
  "Cynthia",
  "Raymond",
  "Clayton",
  "Mike",
  "Jennifer",
];
var search = "Mike";
var firstPos = names.indexOf(search);
console.log("First found " + search + " at position " + firstPos);
var lastPos = names.lastIndexOf(search);
console.log("Last found " + search + " at position " + lastPos);

// Looping Array
var buah = ["Apel", "Mangga", "Pisang", "Jeruk"];
console.log("Loop dengan for:");
for (let i = 0; i < buah.length; i++) {
  console.log(i + ":", buah[i]);
}
console.log("Loop dengan for...of:");
for (let b of buah) {
  console.log(b);
}

// Mengurutkan Array
var angkaAcak = [40, 10, 5, 80, 20];
console.log("Sebelum sort:", angkaAcak);
angkaAcak.sort((a, b) => a - b); // ascending
console.log("Setelah sort ascending:", angkaAcak);
angkaAcak.sort((a, b) => b - a); // descending
console.log("Setelah sort descending:", angkaAcak);
var nums = [1, 2, 3, 4, 5];
nums.reverse(); //pembalikan
console.log(nums); // 5,4,3,2,1

// Fungsi map, filter, dan reduce
let nilai = [60, 85, 90, 45, 70];
// map -> membuat array baru dengan hasil operasi
let nilaiPlus10 = nilai.map(n => n + 10);
console.log("Nilai setelah ditambah 10:", nilaiPlus10);
// filter -> ambil nilai >= 70
let lulus = nilai.filter(n => n >= 70);
console.log("Nilai yang lulus:", lulus);
// reduce -> jumlahkan semua nilai
let total = nilai.reduce((acc, n) => acc + n, 0);
console.log("Total nilai:", total);

