function rollDice(){
    const numOFDice = document.getElementById("numOFDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImg = document.getElementById("diceImg");

    let values = [];
    let image = [];

    for(let i =0 ; i < numOFDice ; i++){
        const value = Math.floor(Math.random() * 6 ) + 1;
        values.push(value);
        image.push(`<img src="dice_images/${value}.png" alt="dice ${value}" width="50" height="50">`);


    }
    diceResult.textContent = `dice : ${values.join(', ')}`;
    diceImg.innerHTML = image.join();

}