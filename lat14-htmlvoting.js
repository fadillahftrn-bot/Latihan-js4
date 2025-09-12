// Array nama siswa (16 orang)
var siswa = ['Ajie', 'Dede', 'Deden', 'Fadillah', 'Fikry', 'Fitri','Intan', 'Iqbal', 'Ismi', 
             'Jajang', 'Rafly', 'Haikal', 'Luthfie', 'Nur Alam', 'Siti Jaozah', 'Siti Sofariah'];

// Array untuk menyimpan vote
var votes = [];

// Proses voting dengan prompt
for(var i = 0; i < siswa.length; i++) {
    var pilihan = prompt(`${siswa[i]}, pilih ketua kelas:\n${siswa.join(', ')}`);
    
    // Validasi input
    if(pilihan && siswa.includes(pilihan)) {
        votes.push(pilihan);
        console.log(`${siswa[i]} memilih: ${pilihan}`);
    } else {
        console.log(`${siswa[i]} tidak memilih / pilihan invalid`);
        votes.push(null);
    }
}

// Hitung suara
var hitungSuara = {};
for(var i = 0; i < votes.length; i++) {
    if(votes[i]) {
        hitungSuara[votes[i]] = (hitungSuara[votes[i]] || 0) + 1;
    }
}

// Tampilkan hasil
console.log("\n=== HASIL VOTING ===");
for(var nama in hitungSuara) {
    console.log(`${nama}: ${hitungSuara[nama]} suara`);
}

// Cari pemenang
var maxSuara = 0;
var pemenang = '';
for(var nama in hitungSuara) {
    if(hitungSuara[nama] > maxSuara) {
        maxSuara = hitungSuara[nama];
        pemenang = nama;
    }
}

console.log(`\nKETUA KELAS TERPILIH: ${pemenang} (${maxSuara} suara)`);