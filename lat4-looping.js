// Fungsi faktorial dengan for loop
function faktorial(n) {
    let hasil = 1;
    for (let i = 1; i <= n; i++) {
        hasil *= i;
    }
    return hasil;
}

// Test dengan beberapa nilai
for (let n = 0; n <= 10; n++) {
    console.log(`Faktorial ${n} adalah ${faktorial(n)}`);
}