const signUpPage = document.getElementById('signUp');
const loginPage = document.getElementById('login');
const loginLink = document.getElementById('loginLink');
const registerLink = document.getElementById('registerLink');
const body = document.body;

loginLink.addEventListener('click', ()=>{
    loginPage.style.display = 'block';
    signUpPage.style.display = 'none';
    body.style.background = 'linear-gradient(90deg, rgb(3, 114, 79), rgb(88, 236, 88))';
});
registerLink.addEventListener('click', ()=>{
    loginPage.style.display = 'none';
    signUpPage.style.display = 'block';
    body.style.background = 'linear-gradient(90deg, rgb(1, 1, 66), rgb(3, 88, 133))';
    
});