// Fungsi konstruktor untuk objek Mahasiswa
function Mahasiswa(nama, nim, jurusan, angkatan) {
    this.nama = nama;
    this.nim = nim;
    this.jurusan = jurusan;
    this.angkatan = angkatan;

    this.tampilkanData = function() {
        console.log(`Nama: ${this.nama}, NIM: ${this.nim}, Jurusan: ${this.jurusan}, Angkatan: ${this.angkatan}`);
    };

    this.ubahJurusan = function(jurusanBaru) {
        this.jurusan = jurusanBaru;
    };

    this.tampilkanAngkatan = function() {
        console.log(`Angkatan: ${this.angkatan}`);
    };
}

// Membuat objek mahasiswa
const mahasiswa1 = new Mahasiswa('Alice', '123456', 'Teknik Informatika', '2021');
const mahasiswa2 = new Mahasiswa('Bob', '654321', 'Sistem Informasi', '2022');
const mahasiswa3 = new Mahasiswa('Charlie', '789012', 'Teknik Komputer', '2023');

// Menampilkan data mahasiswa
mahasiswa1.tampilkanData();
mahasiswa2.tampilkanData();
mahasiswa3.tampilkanData();

// Menampilkan angkatan mahasiswa
mahasiswa1.tampilkanAngkatan();
mahasiswa2.tampilkanAngkatan();
mahasiswa3.tampilkanAngkatan();