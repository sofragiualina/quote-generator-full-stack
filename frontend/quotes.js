const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteButton = document.getElementById("new-quote");

async function displayRandomQuote() {
  const response = await fetch("http://localhost:3000/");
  const randomQuote = await response.json();

  quoteElement.innerText = `"${randomQuote.quote}"`;
  authorElement.innerText = randomQuote.author;
}

displayRandomQuote();

newQuoteButton.addEventListener("click", displayRandomQuote);
