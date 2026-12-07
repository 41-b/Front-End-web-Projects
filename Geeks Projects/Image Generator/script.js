const promptInput = document.getElementById('text');
const form = document.querySelector('.form');
const imageBox = document.querySelector('.img-box');
const statusText = document.getElementById('status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const prompt = promptInput.value.trim();
  if (!prompt) {
    statusText.textContent = 'Please enter a description for the image.';
    promptInput.focus();
    return;
  }

  const image = document.createElement('img');
  image.alt = `AI-generated image for: ${prompt}`;
  image.onload = () => {
    statusText.textContent = 'Image generated.';
  };
  image.onerror = () => {
    image.remove();
    statusText.textContent = 'Unable to generate the image. Please try again.';
  };

  statusText.textContent = 'Generating image...';
  imageBox.replaceChildren(image);
  imageBox.style.display = 'block';
  image.src = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
});