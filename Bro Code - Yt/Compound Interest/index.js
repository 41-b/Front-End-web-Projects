function calculateInterest(){

    const principal = document.getElementById('principal').value;
    const rate = document.getElementById('rate').value/100;
    const time = document.getElementById('time').value;
    const frequency = document.getElementById('frequency').value;
    const result = document.getElementById('result');

    if(principal <0 || rate <0 || time <0 || frequency <0 || isNaN(principal) || isNaN(rate) || isNaN(time) || isNaN(frequency)){
        alert("Please enter a positive number");
        return;
    }
    const interest = principal*Math.pow(1 + rate/frequency, frequency*time);
   // const interest = principal * (1+ rate/frequency)**(frequency*time);
    result.textContent = interest.toLocaleString('en-US', {style: "currency", currency: "USD"});
    result.style.display = 'inline-block';
    
}
 