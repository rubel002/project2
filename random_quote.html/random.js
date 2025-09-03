const randomQuote = [
  {
    quote: "I believe life is an intelligent thing: that things aren't random",
    author: "Steve Jobs",
  },
  {
    quote: "Goals transform a random walk into a chase",
    author: "Mihaly",
  },
  {
    quote: "Random chance plays a huge part in everybody's life",
    author: "Rubel"
  },
  {
    quote: "We can all fight against loneliness by engaging in random acts of kindness",
    author: "Rini"
  },
  {
    quote: "Life just doesn't care about our aspirations or sadness. It's often random and it's often stupid and it's often completely unexpected, and the closures and the epiphanies and revelations we end up receiving from life, begrudgingly, rarely turn out to be the ones we thought.",
    author: "Milla",
  },
];
    
const quoteElement = document.querySelector("#quote");
const authorElement = document.querySelector("#author");
const button = document.querySelector("#button");

function autoQuote() {
const quoteIndex = Math.floor(Math.random() * randomQuote.length);
//console.log(quoteIndex);
quoteElement.textContent = randomQuote[quoteIndex].quote;
authorElement.textContent = randomQuote[quoteIndex].author;
}
autoQuote();

button.addEventListener('click', autoQuote);