var bil = [];
var ganjil = [];
var genap = [];

// Push 1-20
for(var i = 1; i <= 20; i++) {
    bil.push(i);
    i % 2 === 0 ? genap.push(i) : ganjil.push(i);
}

console.log("Bilangan: " + bil.join(", "));
console.log("Ganjil: " + ganjil.join(", "));
console.log("Genap: " + genap.join(", "));

// Pop
bil.pop();
ganjil.pop();
genap.pop();
console.log("Setelah pop: " + bil.join(", ") + " | " + ganjil.join(", ") + " | " + genap.join(", "));