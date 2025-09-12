var namaSiswa = [];
var nilaiSiswa = [];
var statusSiswa = [];

// Push data
namaSiswa.push("Andi", "Budi", "Citra");
nilaiSiswa.push(85, 60, 90);

// Status berdasarkan nilai
for(var i = 0; i < nilaiSiswa.length; i++) {
    statusSiswa.push(nilaiSiswa[i] >= 75 ? "LULUS" : "TIDAK LULUS");
}

// Tampilkan dengan join
console.log("Nama: " + namaSiswa.join(" | "));
console.log("Nilai: " + nilaiSiswa.join(" | "));
console.log("Status: " + statusSiswa.join(" | "));

// Pop (hapus terakhir)
namaSiswa.pop();
nilaiSiswa.pop();
statusSiswa.pop();
console.log("yang tidak lulus " + namaSiswa.join(" dan "));