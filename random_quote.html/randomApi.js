const quoteElement = document.querySelector("#quote");
const authorElement = document.querySelector("#author");
const button = document.querySelector("#button");

const urlAPI = 'https://api.api-ninjas.com/v1/hobbies?category=general';
const keyAPI = 'u/KFN1uKs79fpSAqacx4Kw==dB7Ry4L2ptunjAvV';


const getQuote = () => {
  fetch(urlAPI, {
    headers: { "X-Api-Key": keyAPI }
  })
    .then(data => data.json())
    .then(item => {
      console.log(item[0]);
      
      
     
      quoteElement.textContent = item[0].quote;
      authorElement.textContent = item[0].author;
      
      
    });
    
};

getQuote();
button.addEventListener("click", getQuote);
