

const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs!",
  "I just got fired from the keyboard factory. They said I wasn't putting in enough shifts!",
  "Debugging: Removing the needles from the haystack.",
  "A user interface is like a joke. If you have to explain it, it's not that good."
];

const quotes = [
  "Code is like humor. When you have to explain it, it's bad.",
  "First, solve the problem. Then, write the code.John Johnson",
  "Experience is the name everyone gives to their mistakes.Oscar Wilde",
  "The best error message is the one that never shows up.",
];

let lastJoke = null;
let lastQuote = null;

function getRandomItem(arr, lastItem) {
  if (arr.length === 0) return "No items available.";
  let item;
  do {
    item = arr[Math.floor(Math.random() * arr.length)];
  } while (item === lastItem && arr.length > 1);
  return item;
}
 
// to make buttons clickable.
document.getElementById("new-joke").addEventListener("click", () => {
  const jokeText = document.getElementById("joke-text");
  const newJoke = getRandomItem(jokes, lastJoke);
  lastJoke = newJoke;

  jokeText.classList.add("fade");
  setTimeout(() => {
    jokeText.textContent = newJoke;
    jokeText.classList.remove("fade");
  }, 300);
});

document.getElementById("new-quote").addEventListener("click", () => {
  const quote = getRandomItem(quotes, lastQuote);
  lastQuote = quote;
  const quoteText = document.getElementById("quote-text");
  quoteText.classList.add("fade");
  setTimeout(() => {
    quoteText.textContent = quote;
    quoteText.classList.remove("fade");
  }, 300);
});

function copyText(text) {
  navigator.clipboard.writeText(text);
  alert("Copied to clipboard!");
}

document.getElementById("copy-joke").addEventListener("click", () => {
  copyText(document.getElementById("joke-text").textContent);
});

document.getElementById("copy-quote").addEventListener("click", () => {
  copyText(document.getElementById("quote-text").textContent);
});

function shareText(text) {
  if (navigator.share) {
    navigator.share({ text });
  } else {
    alert("Sharing not supported on this browser.");
  }
}

document.getElementById("share-joke").addEventListener("click", () => {
  shareText(document.getElementById("joke-text").textContent);
});

document.getElementById("share-quote").addEventListener("click", () => {
  shareText(document.getElementById("quote-text").textContent);
});
