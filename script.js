const form = document.getElementById("gadget-form");
const input = document.getElementById("user-input");
const errorMsg = document.getElementById("error-msg");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");
const charCount = document.getElementById("char-count");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const cleaned = input.value.trim();

  if (!cleaned) {
    resultBox.hidden = true;
    errorMsg.textContent = "Please enter some text before submitting.";
    errorMsg.hidden = false;
    return;
  }

  errorMsg.hidden = true;
  resultText.textContent = cleaned;
  charCount.textContent = `Characters: ${cleaned.length}`;
  resultBox.hidden = false;
});
