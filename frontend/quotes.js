const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteButton = document.getElementById("new-quote");

async function displayRandomQuote() {
  const response = await fetch(
    "https://sofragiualina-quote-generator-backend.trainees.hosting.cyf.academy/",
  );
  const randomQuote = await response.json();

  quoteElement.innerText = `"${randomQuote.quote}"`;
  authorElement.innerText = randomQuote.author;
}

displayRandomQuote();

newQuoteButton.addEventListener("click", displayRandomQuote);
