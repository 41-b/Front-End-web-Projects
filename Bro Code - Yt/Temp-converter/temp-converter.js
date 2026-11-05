
const textBox = document.getElementById('textBox');
const c_f = document.getElementById('c-f');
const f_c = document.getElementById('f-c');
let submit = document.getElementById('submit');
const result = document.getElementById('result');
let temp;

function convert(){
    if(f_c.checked){
        temp = Number(textBox.value);
        temp = (temp-32)* (5/9) ;
       result.textContent = temp.toFixed(1) + 'C' ;
       
    }else if(c_f.checked){
          temp = Number(textBox.value);
        temp = temp*9/5 +
        32 ;
       result.textContent = temp.toFixed(1) + 'F' ;
        
       
    }else{
        result.textContent = 'Select a unit';
    }

    
}