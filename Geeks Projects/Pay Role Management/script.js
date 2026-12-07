const bill = document.getElementById('bill');
const cash = document.getElementById('cash');
const check = document.getElementById('check');
const table = document.getElementById('table');
let noOfNotes = document.querySelectorAll(".no-of-notes");
let notes = [2000, 500, 100, 20, 10, 5, 1];


function checkChange(){
    

    const billAmount = Number(bill.value);
    const cashGiven = Number(cash.value);

    let remaining = (cashGiven- billAmount);
    for(let i = 0; i<notes.length; i++){
        const numNotes = Math.trunc(remaining/notes[i]);

        remaining %= notes[i];
        noOfNotes[i].innerHTML = numNotes;
    }

//    table.innerHTML = ' ';
//     const nDifference =(cashGiven- billAmount);   
//     const n2000 = parseInt(nDifference/2000);

//     const difference2000 = nDifference - (n2000*2000);
//     const n500 = parseInt(difference2000/500);

//     const dif500 = difference2000 - (n500*500);
//     const n100  = parseInt(dif500/100);

//     const dif100 = dif500- (n100*100);
//     const n20  = parseInt(dif100/20);

//     const dif20 = dif100 - (n20*20);
//     const n10  = parseInt(dif20/10);

//     const dif10 = dif20 - (n10*10);
//     const n5  = parseInt(dif10/5);

//     const dif5 = dif10 - (n5*5);
//     const n1  = parseInt(dif5/1);

//     table.innerHTML = `
    
//         <caption>
//           Return Change
//         </caption>
//         <tr>
//           <th>Notes</th>
//           <td id="2000">2000</td>
//           <td id="500">500</td>
//           <td id="100">100</td>
//           <td id="20">20</td>
//           <td id="10">10</td>
//           <td id="5">5</td>
//           <td id="1">1</td>
//         </tr>
         
//         <tr>
//           <th>No of Notes</th>
//           <td>${n2000}</td>
//           <td>${n500}</td>
//           <td>${n100}</td>
//           <td>${n20}</td>
//           <td>${n10}</td>
//           <td>${n5}</td>
//           <td>${n1}</td>
//         </tr>
//         `;
   
    table.style.display = 'table';
}