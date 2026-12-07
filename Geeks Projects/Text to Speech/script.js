const text = document.getElementById('text');
const play = document.getElementById('playSound');

play.addEventListener('click', ()=>{
    const speechSynth = window.speechSynthesis;
    const enteredText = text.value;
    const error = document.querySelector('.error-para');

    if(!speechSynth.speaking && !enteredText.trim().length){
        error.textContent = `Nothing to Convert! 
        Enter text in the text area`;
    }
    if(!speechSynth.speaking && enteredText.trim().length){
        error.textContent = ' ';
        const newUtter = new SpeechSynthesisUtterance(enteredText);
        speechSynth.speak(newUtter);
        play.textContent = 'Sound is Playing..'
    }

    setTimeout(()=>{
        play.textContent = 'Play Converted Sound'
    }, 5000);
})
//--------------- form  -------
// const speechGenerated = window.speechSynthesis;
// const utter = new SpeechSynthesisUtterance(text)
// speechGenerated.speak(utter);
