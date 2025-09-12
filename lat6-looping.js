// Manipulasi Array
var arr = ['a',1,true];
console.log(arr);

console.log([1]);

//Nambah - DIPERBAIKI
var arr = [];
    arr[0] = 'ade';  // arr1 -> arr
    arr[1] = 'asep'; // arr2 -> arr
    arr[2] = 'agus'; // arr3 -> arr
console.log(arr);

//Menghapus - SUDAH BENAR
var arr = ['ade','asep','agus'];
arr[1] = undefined;
console.log(arr); // ['ade', undefined, 'agus']
console.log(arr[2]);

