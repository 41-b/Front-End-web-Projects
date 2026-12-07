const sub1 = document.getElementById('sub1');
const sub2 = document.getElementById('sub2');
const sub3 = document.getElementById('sub3');
const calculate = document.getElementById('calculate');
const result = document.getElementById('result');





function calculateGrade(){
   
    result.textContent = (Number(sub1.value) + Number(sub2.value) + Number(sub3.value))/300*4;
    
    
}

// const total = Number(sub1.value) + Number(sub2.value) + Number(sub3.value);
// const grade = total/300*4;