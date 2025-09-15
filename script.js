// let a = 12
// console.log(a);
// a = 5
// console.log(a);
// a = 34+78
// console.log(a);
// const b = 23

// a += 53
// console.log(a);

// function bb(a,b,c,d) {
//    console.log("ЭЩКЕРЕ");
//    return a+b+c+d
// }
// let x = 52
// x = bb(x,1488,228,69)
// console.log(x);

// let a = 52
// let b = 69

// function plus(a,b) {
//     console.log(a+b);
// }

// function minus(a,b) {
//     return a-b
// }

// let result = minus(a,b)
// console.log(result);
// plus(a,b)



// function show() {
//     alert("Эщкереееререререр");
    
// }

// const btn = document.getElementById("btn")
// console.log(btn);
// btn.addEventListener("click", show)

// function show1() {
//     alert("ЭЩКЕРЕ");
    
// }

// const btn123 = document.getElementById("btn123")
// console.log(btn123);
// btn123.addEventListener("click", show1)



// function show2() {
//     alert("ЭЭЭЭЭЭЭЩКЕРЕ");
    
// }

// const btn1488 = document.getElementById("btn1488")
// console.log(btn1488);
// btn1488.addEventListener("click", show2)



// function show3() {
//     alert("ESHKERE");
    
// }

// const btn69 = document.getElementById("btn69")
// console.log(btn69);
// btn69.addEventListener("click", show3)


// function show3() {
//     alert(nemosh.value);
    
// }





const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const btnSum = document.getElementById("btnSum");
const result = document.getElementById("result");

function plus() {
    result.textContent = Number(num1.value) + Number(num2.value)
}

// function err() {
//     if (result.textContent == NaN) {
//         result.textContent = "Неа";
    
//     } else{
//         plus()
//     }
// }

btnSum.addEventListener("click", plus)


// ! = противоположность
// && = и
// || = или