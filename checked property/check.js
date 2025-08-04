myCheckBox = document.getElementById("myCheckBox");
visabtn = document.getElementById("visabtn");
masterbtn = document.getElementById("masterbtn");
paypalbtn = document.getElementById("paypalbtn");
submitbtn = document.getElementById("submitbtn");
subresult = document.getElementById("subresult");
payresult = document.getElementById("payresult");

submitbtn.onclick = function(){
    if (myCheckBox.checked){
        subresult.textContent = `You are Subscribed`;
    }
    else{
        subresult.textContent = `You are not Subscribed`;
    }
    if(visabtn.checked){
        payresult.textContent = `You are paying with Visa`;
    }
    else if(masterbtn.checked){
        payresult.textContent = `You are paying with Master Card`;
    }
    else if(paypalbtn.checked){
        payresult.textContent = `You are paying with Paypal`;
    }
    else{
        payresult.textContent = `You must select a payment type`;
    }
    }
