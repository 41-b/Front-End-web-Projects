

function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const result = document.getElementById('result');
    const diceImage = document.getElementById('image')
    const values = [];
    const images = [];

    for(let i=0; i< numOfDice; i++){
        const value= Math.floor(Math.random()*6) + 1;
        values.push(value);
        images.push(`<img src="dice-image/${value}.png" alt="Dice-${value}" >`);
    }
    result.textContent = `Dice: ${values.join(', ')}`;
    diceImage.innerHTML = images.join('');

}
