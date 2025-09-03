// Deklarasi array
const daftarTeman = ['Ali', 'Budi', 'Citra', 'Dewi', 'Eka'];
const namaDesa = ['Desa A', 'Desa B', 'Desa C', 'Desa D'];

// Mencari elemen menggunakan indexOf()
const indexBudi = daftarTeman.indexOf('Budi');
console.log(`Index Budi: ${indexBudi}`); // Output: Index Budi: 1

// Mencari elemen menggunakan lastIndexOf()
const indexDewi = daftarTeman.lastIndexOf('Dewi');
console.log(`Index Dewi: ${indexDewi}`); // Output: Index Dewi: 3

// Mencari elemen menggunakan includes()
const adaCitra = daftarTeman.includes('Citra');
console.log(`Apakah Citra ada dalam daftar teman? ${adaCitra}`); // Output: true

const adaDesaE = namaDesa.includes('Desa E');
console.log(`Apakah Desa E ada dalam daftar desa? ${adaDesaE}`); // Output: false

