// Feel free to use this array of fortunes or come up with your own!
const fortunes = [
  "It is certain",
  "It is decidedly so",
  "Without a doubt",
  "Yes definitely",
  "You may rely on it",
  "As I see it, yes",
  "Most likely",
  "Outlook good",
  "Yes",
  "Signs point to yes ",
  "Reply hazy, try again",
  "Ask again later",
  "Better not tell you now",
  "Cannot predict now",
  "Concentrate and ask again ",
  "Don't count on it",
  "My reply is no",
  "My sources say no",
  "Outlook not so good",
  "Very doubtful",
  "Yes Queen 💅",
  "Maybe, move with precaution",
  "In the near future, not today",
  "God knows"
];

/* 
TODO:
- [x] Add an event listener to the ask button that:
  - [x] hides the eight ball (hint: adjust the style.display property)
  - [x] generates a random fortune from the fortunes array
  - [x] shows the fortune in the answer element
*/

const askButton = document.getElementById('ask-btn');
const eightBall = document.getElementById('eight');
const answer = document.getElementById('answer');

askButton.addEventListener('click', () => {
  eightBall.style.display = 'none';
  answer.style.display = 'block';
  const randomFortune = Math.floor(Math.random() * fortunes.length);
  answer.textContent = fortunes[randomFortune];
});
