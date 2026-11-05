const submit = document.getElementById('submit');
const failed = document.getElementById('failed');
const information = document.getElementById('information');
const warning = document.getElementById('warning');
const toast = document.querySelectorAll('toast');

submit.addEventListener('click', ()=>{
   toast.style.display = 'block';
});

