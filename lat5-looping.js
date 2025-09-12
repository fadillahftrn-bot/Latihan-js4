var myfunc = function(){
    console.log('Hello World');
};

var hari = ['senin','selasa','Rabu','Kamis','Jumat'];
var angka = [10,20,30,40];
var camp = ['teks',2,false];

var myarr = ['teks',2, false, hari, angka,myfunc];
var mycamp = ['teks', 2, false,myfunc,[4,5,6]];

// Yang benar (mycamp[4] tidak ada!):
console.log(myarr[3]); // function
console.log(angka[1]);
console.log(hari[2]);
