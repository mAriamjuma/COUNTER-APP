const button1=document.getElementById("increament");
const button2=document.getElementById("Reset");
const button3=document.getElementById("Decreament");
const currentDisplay=document.getElementById("paragraph");

let counter=0;

function Increament(){
    counter++;
    currentDisplay.innerHTML=counter;

}
function Reset(){
    counter=0;
    currentDisplay.innerHTML=counter;

}
function Decreament(){
    counter--;
    currentDisplay.innerHTML=counter;

}
button1.addEventListener("click",Increament);
button2.addEventListener("click",Reset);
button3.addEventListener("click",Decreament);