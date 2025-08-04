function GenaratePassword(length,includelowercase,includenumbers,includeuppercase,includesymbols){
    const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
    const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+";

    let allowedChars = "";
    let password = "";

    allowedChars += includelowercase ? lowerCaseChars  : "";
    allowedChars += includeuppercase ? upperCaseChars  : "";
    allowedChars += includesymbols ? symbols  : "";
    allowedChars += includenumbers ? numbers  : "";
   
    //console.log(allowedChars);
    if (length<= 0){
        return `(password length must be atleast 1 )`;

    }
    if(allowedChars.length === 0){
        return `(atleast 1 set of characters needs to be selected)`;
    }
    
    for(let i=0; i < length ; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];


    }
    return password;
}

function onGenerateClick() {
const textbox = document.getElementById("textbox");
const passwordLenght = 12;
const includelowercase = true;
const includeuppercase = true;
const includenumbers = true;
const includesymbols = true;

const password = GenaratePassword(passwordLenght,includelowercase,includenumbers,includeuppercase,includesymbols);
console.log(`${password}`);

textbox.value = password;

}