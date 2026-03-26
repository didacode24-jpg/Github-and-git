const textChange = document.getElementById("text");
const colorChange = document.getElementById("color")
const myInfo = document .getElementById("my")
const para = document.querySelector("p");
const divColor = document.querySelector(".color");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const age = document.getElementById("age");
const diro = document.getElementById("diro");

function changeText(){
    para.innerHTML = "this paragraph is chamge imedately"
}
function changeColor(){
    divColor.style.backgroundColor = "#985ede"
    divColor.style.fontSize = "34px"
    divColor.style.fontWeight = "800"
    divColor.style.color = "white"
    
}


function myInformation(){
const finame = fname.value
const laname = lname.value
const ages = age.value
 diro.innerHTML =  `my name is ${finame} ${laname}  i am ${ages} years old`
}