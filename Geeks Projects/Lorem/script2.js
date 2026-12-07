const tagOptions = ["p", "h1", "h2", "h3", "h4", "h5", "h6", "span"];

const paragraphSlider = document.getElementById("paragraph");
const wordSlider = document.getElementById("words");
const paraDisplay = document.getElementById("paragraphsValue");
const wordDisplay = document.getElementById("wordsValue");
const tagSelector = document.getElementById("tag");
const includeSelector = document.getElementById("include");
const generateButton = document.getElementById("generate");
const result = document.getElementById("result");

const loremIpsumText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Diam in arcu cursus euismod quis viverra nibh. Nunc aliquet bibendum enim facilisis gravida neque convallis a cras. Sagittis purus sit amet volutpat consequat mauris. Duis ultricies lacus sed turpis tincidunt id. Consequat interdum varius sit amet mattis vulputate. Enim sed faucibus turpis in eu. Ridiculus mus mauris vitae ultricies leo integer malesuada nunc vel. Nulla pharetra diam sit amet nisl suscipit. Lobortis elementum nibh tellus molestie nunc non blandit massa enim. Dis parturient montes nascetur ridiculus mus. Justo nec ultrices dui sapien eget. Enim tortor at auctor urna nunc. Dictumst quisque sagittis purus sit amet volutpat consequat mauris nunc.`;

function createOptions() {
  tagOptions.forEach((tag) => {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = `<${tag}>`;
    tagSelector.appendChild(option);
  });
  tagSelector.value = "p";
}

function updateSliderValues() {
  paraDisplay.textContent = paragraphSlider.value;
  wordDisplay.textContent = wordSlider.value;
}

function generateWords(numWords) {
  const words = loremIpsumText.split(" ").filter(Boolean);

  if (numWords <= words.length) {
    return words.slice(0, numWords).join(" ");
  }

  return words.join(" ");
}

function generateLorem(paragraphs, wordsPerParagraph, tag, includeHtml) {
  const paragraphsArray = [];

  for (let i = 0; i < paragraphs; i++) {
    const words = generateWords(wordsPerParagraph);
    const paragraphText =
      includeHtml === "Yes" ? `<${tag}>${words}</${tag}>` : words;

    paragraphsArray.push(paragraphText);
  }

  return paragraphsArray.join("\n");
}

function displayLorem(text) {
  result.value = text;
}

paragraphSlider.addEventListener("input", updateSliderValues);
wordSlider.addEventListener("input", updateSliderValues);

generateButton.addEventListener("click", () => {
  const paragraphs = Number(paragraphSlider.value);
  const wordsPerParagraph = Number(wordSlider.value);
  const selectedTag = tagSelector.value;
  const includeHtml = includeSelector.value;

  const text = generateLorem(paragraphs, wordsPerParagraph, selectedTag, includeHtml);
  displayLorem(text);
});

createOptions();
updateSliderValues();