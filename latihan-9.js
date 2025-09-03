// Membuat array berisi 5 nama teman sekelas
let temanSekelas = ['Ali', 'Budi', 'Citra', 'Dewi', 'Eko'];

// Menambahkan 2 nama di akhir array
temanSekelas.push('Fani', 'Gina');

// Menambahkan 1 nama di awal array
temanSekelas.unshift('Hani');

// Menghapus nama terakhir menggunakan .pop()
temanSekelas.pop();

// Menampilkan semua nama menggunakan loop for...of
for (let nama of temanSekelas) {
    console.log(nama);
}

// Mencari index dari salah satu nama di array
let indexCitra = temanSekelas.indexOf('Citra');
console.log('Index Citra:', indexCitra);

// Mengurutkan nama-nama secara alfabet
temanSekelas.sort();
console.log('Nama setelah diurutkan:', temanSekelas);

