const input = document.getElementById('searchBar');
const form = document.querySelector('.form');
const profileDisplay = document.querySelector('.profile');
const searchIcon = document.querySelector(".searchIcon");

searchIcon.addEventListener('click', ()=>{
    const user = input.value;
    profileDisplay.innerHTML = `
        <p>Hello, ${user}</p>
    `;
    profileDisplay.style.display = 'block';
})

// form.addEventListener('submit', async event=>{
//     event.preventDefault();
//     const user = input.value;
//     if(user){
//         try{
//            const userProfile = await fetchProfile(user);
//             displayProfile(userProfile);
//         }catch(error){
//             displayError(error);
//         }
//     }
// })

// async function fetchProfile(user){
//     const gitApi = "https://api.github.com/users/";
//     let response = await fetch(gitApi);
//     if(!response.ok){
//         throw new Error('Could not fetch user profile');
//     }
//     return await response.json();
// }
// function displayProfile(){
   
// }
// function displayError(){
  
// }