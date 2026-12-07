const billAmount = document.getElementById('bill');
const feedBack  = document.getElementById('feedBack');
const numOfPersons = document.getElementById('persons');
const calculate = document.getElementById('calculate');
const resultDisplay = document.getElementById('result');


function calculateTip(){
    const tip = (Number(billAmount.value)/Number(numOfPersons.value)*[Number(feedBack.value)/100]).toFixed(2);

    resultDisplay.textContent = `TIP Amount = $${tip} each`;
}