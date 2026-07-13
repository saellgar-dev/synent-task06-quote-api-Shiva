const quote = document.getElementById("quote");
const author = document.getElementById("author");
const loading = document.getElementById("loading");

const newQuote = document.getElementById("newQuote");
const copyQuote = document.getElementById("copyQuote");

// Free Quotes API
const API = "https://dummyjson.com/quotes/random";

async function getQuote(){

loading.innerHTML="⏳ Loading quote...";

quote.innerHTML="";
author.innerHTML="";

try{

const response = await fetch(API);

if(!response.ok){
throw new Error("Failed");
}

const data = await response.json();

quote.innerHTML = `"${data.quote}"`;

author.innerHTML = "— " + data.author;

loading.innerHTML="";

}catch(error){

loading.innerHTML="";

quote.innerHTML="❌ Unable to load quote.";

author.innerHTML="Please check your internet connection.";

console.log(error);

}

}

newQuote.addEventListener("click",getQuote);

copyQuote.addEventListener("click",()=>{

const text=quote.innerText+"\n"+author.innerText;

navigator.clipboard.writeText(text);

copyQuote.innerHTML="✅ Copied";

setTimeout(()=>{

copyQuote.innerHTML="📋 Copy";

},1500);

});

getQuote();