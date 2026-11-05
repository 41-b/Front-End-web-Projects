const tagOptions = [
    "p", "h1", "h2",
    "h3", "h4", "h5",
    "h6", "span",
];
const paragraphSlider = document.getElementById('paragraph');
const wordSlider = document.getElementById('words');
const paraDisplay = document.getElementById('paragraphsValue');
const wordDisplay = document.getElementById('wordsValue');
const tagSelector =document.getElementById('tag');
const include = document.getElementById('include').value;
const generate = document.getElementById('generate');
const reuslt = document.getElementById('result');
let numOfParagraphs;
let numOfWords;
let tag;

const lorem =  `Lorem ipsum dolor sit amet 
        consectetur adipiscing elit sed 
        do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.`;

 const loremIpsumText =
        `Lorem ipsum dolor sit amet, consectetur 
        adipiscing elit, sed do eiusmod tempor 
        incididunt ut labore et dolore magna 
        aliqua. Diam in arcu cursus euismod 
        quis viverra nibh. Nunc aliquet bibendum
        enim facilisis gravida neque convallis 
        a cras. Sagittis purus sit amet volutpat
        Consequat mauris. Duis ultricies lacus 
        sed turpis tincidunt id. Consequat interdum
        varius sit amet mattis vulputate. Enim sed
        faucibus turpis in eu. Ridiculus mus mauris
        vitae ultricies leo integer malesuada nunc vel.
        Nulla pharetra diam sit amet nisl suscipit.
        Lobortis elementum nibh tellus molestie nunc
        non blandit massa enim. Dis parturient montes
        nascetur ridiculus mus. Justo nec ultrices dui
        sapien eget. Enim tortor at auctor urna nunc.
        Dictumst quisque sagittis purus sit amet volutpat
        consequat mauris nunc.`;


paragraphSlider.addEventListener('click', ()=>{
    paraDisplay.textContent = paragraphSlider.value;
    numOfParagraphs = Number(paragraphSlider.value);
});
wordSlider.addEventListener('click', ()=>{
    wordDisplay.textContent = wordSlider.value;
    numOfWords = Number(wordSlider.value);
});

function createOptions(){
    tagOptions.forEach((tag)=>{
        const option = document.createElement("option");
        option.value = tag;
        option.textContent = `<${tag}>`;
        tagSelector.appendChild(option);
    });
}
tagSelector.addEventListener('click', createOptions());
tag = tagSelector.value;

function generateLorem(paragraphs, wordsPerParagraph, tag, include){
    const loremArray = new Array(paragraphs).fill(' ');
    const words = generateWords(wordsPerParagraph);

    for(let i=0; i<= paragraphs; i++){
        loremArray[i] = (include === 'Yes'? `<${tag}>${words}</${tag}` : words);
    }

    return loremArray.join('\n');
}
function generateWords(numWords){
   const words = loremIpsumText.split(' ');
   if(numWords<=words.length){
    return words.slice(0, numWords).join(' ');
   }else{
    return words.join(' ');
   }
}
function displayLorem(text){
    reuslt.value = text;
}

const loremText = generateLorem(numOfParagraphs, numOfWords, tag, include);

generate.addEventListener('click', displayLorem(loremText));


