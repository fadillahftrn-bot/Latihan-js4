// Fungsi faktorial menggunakan rekursi (kode asli)
function faktorialRekursi(n) {
    if (n === 0) 
        return 1;
    return n * faktorialRekursi(n - 1);
}

// Fungsi faktorial menggunakan for loop
function faktorialLoop(n) {
    if (n === 0) return 1;
    
    let hasil = 1;
    for (let i = 1; i <= n; i++) {
        hasil *= i;
    }
    return hasil;
}

// Contoh 1: Menghitung faktorial untuk satu nilai
let n = 5;
let hasilRekursi = faktorialRekursi(n);
let hasilLoop = faktorialLoop(n);

// Contoh 2: Menggunakan for loop untuk menghitung faktorial beberapa angka
console.log('\n=== Faktorial 0 sampai 10 ===');
for (let i = 0; i <= 10; i++) {
    console.log(`Faktorial ${i} adalah ${faktorialLoop(i)}`);
}
