const display =document.getElementById("display");
const head = document.getElementById("head-msg");
head.style.backgroundColor = "orange";

function appendtoDisplay(input){
    display.value += input;

}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value ="error";
    }

}

function clearDisplay(){
    display.value = "";
}