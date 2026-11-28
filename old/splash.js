// splash.js
const randomTexts = [
    "Runs on beer and cats!",
    "Astrophysicist technically!",
    "a total loser",
    "hacker, sort of",
    "In love <3",
    "Happy Chrimbus!",
    "string theory is wack fr",
    "will die by my own hand",
    "suicidal",
    "read stars not horoscopes",
    "medicated",
    "clinically depressed :(",
    "theif",
    "death to the bourgeoisie!",
    "power to the proletariat!",
    "only 59 warnings and 19 errors!",
    "bruh.",
    "it's giving 'guillotine'",
];

document.addEventListener("DOMContentLoaded", function() {
    const splashElement = document.getElementById("splashtxt");
    if (splashElement) {
        splashElement.innerText = randomTexts[Math.floor(Math.random() * randomTexts.length)];
    }
});
