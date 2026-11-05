const weight = document.getElementById('weight');
const height = document.getElementById('height');
const calculate = document.getElementById('calculate');
const result = document.getElementById('result');





function calculateBMI(){
   
    result.textContent = (Number(weight.value) / ([Number(height.value)/100] * [Number(height.value)]/100)).toFixed(2);
    
    
}