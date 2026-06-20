function greet(name) {
    return "Hello, " + name;

}
console.log(greet("Omar Elmi"));

function addNumbers(numb1, numb2) {
    return numb1 + numb2;
}
console.log(addNumbers(5, 7));

let x= 10;
function changeValue() {
    let x = 20;
    console.log("Inside function: ", x);
}
console.log("Before function: ", x);
changeValue();
console.log("After function: ", x);

function outerFunction() {
    let count = 0;
    return function () {
        count++;
        return count;
    }
}   

let counter = outerFunction();
console.log(counter()); 
console.log(counter());
console.log(counter()); 

