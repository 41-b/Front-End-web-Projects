const subNum = document.getElementById('subNum');
const enter = document.getElementById('enter');
const form = document.getElementById('form');
const table = document.getElementById('table');

const calculate = document.getElementById('calculate');
const result = document.getElementById('result');



enter.addEventListener('click', ()=>{

     form.innerHTML = ' ';
     

    for(let i = 1; i <= Number(subNum.value); i++){
        
        // const label = document.createElement('label');
        // label.textContent = `Subject ${i}: `;
        // label.htmlFor = `subject${i}`;
        // form.appendChild(label);
        // const input = document.createElement('input');
        // input.id = `subject${i}`;
        // input.type = 'number';
        // form.appendChild(input);
        // const br = document.createElement('br');
        // form.appendChild(br);
       
        form.innerHTML += `
        <div class = "inputBox">
        <label for = "subject${i}" > Subject ${i}: </label>
        <input type = "number" id = "subject${i}" min="1" max="100"/>
        </div>
        `;

        form.style.display = 'flex';
        calculate.style.display = 'block';
    }    
});


function calculateGPA(){    
    table.innerHTML = ' ';   
     table.innerHTML = `
    <tr>
          <th>Subject</th>
          <th>Grade</th>
     </tr>
        `;
    
    const count = Number(subNum.value);
    let sum = 0;

     for(let i = 1; i <= count; i++){
        const input = document.getElementById(`subject${i}`);
        const score = Number(input.value);
        sum += score; 

        if (input.value === '' || !Number.isFinite(score) || score < 0 || score > 100) {
            result.textContent = `Enter a score from 0 to 100 for Subject ${i}.`;
            return;
        }
        
         let grade;

       if(score > 90){
            grade = 'A';
        }
        else if(score > 80){
            grade = 'B';
        }
        else if(score > 70){
            grade = 'C';
        }
        else if(score > 60){
            grade = 'D';
        }else {
            grade = 'F';
        }
        table.innerHTML += `
        <table>
        <tr>
            <td>Subject ${i}</td>
            <td>${grade}</td>
        </tr>
        </table>
        `;
        
          table.style.display = 'block';
     }
    const gpa = (sum / count / 100) * 4;
    result.textContent = `Your GPA is ${gpa.toFixed(2)} out of 4.00`;
  
}

// function calculateGrade(score){
    

    // let grade;
    // const count = Number(subNum.value);
    // for(let i = 1; i <= count; i++){
    //     const input = document.getElementById(`subject${i}`);
    //     const score = Number(input.value);
    //     if (input.value === '' || !Number.isFinite(score) || score < 0 || score > 100) {
    //         result.textContent = `Enter a score from 0 to 100 for Subject ${i}.`;
    //         return;
    //     }

        // if(score > 90){
        //     grade = 'A';
        // }
        // else if(score > 80){
        //     grade = 'B';
        // }
        // else if(score > 70){
        //     grade = 'C';
        // }
        // else if(score > 60){
        //     grade = 'D';
        // }else {
        //     grade = 'F';
        // }
        // table.innerHTML += `
        // <table>
        // <tr>
        //     <td>Subject ${i}</td>
        //     <td>${grade}</td>
        // </tr>
        // </table>
        // `;
        // const tr = document.createElement('tr');
        // const td = document.createElement('td');
        // td.textContent = `Subject ${i}`;

        // // table.appendChild(tr);
        // tr.appendChild(td);

        // table.style.display = 'block';
    // }


