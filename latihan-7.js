// Membuat array dengan nama mahasiswa
let mahasiswa = ["Agus", "Zidni", "Joko", "Faiz"];
console.log("Array awal:", mahasiswa);

// Menambahkan elemen nama kelas di akhir array
mahasiswa.push("Kelas B");
console.log("Setelah push:", mahasiswa);

// Menambahkan elemen "Angkatan" di awal array
mahasiswa.unshift("Angkatan");
console.log("Setelah unshift:", mahasiswa);

// Menghapus elemen terakhir array
mahasiswa.pop();
console.log("Setelah pop:", mahasiswa);

// Menghapus elemen pertama array
mahasiswa.shift();
console.log("Setelah shift:", mahasiswa);

// Menghapus elemen kedua (indeks 1) menggunakan splice()
mahasiswa.splice(1, 1);
console.log("Setelah splice:", mahasiswa);

// Menampilkan hasil akhir array
console.log("Array akhir:", mahasiswa);
