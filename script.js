const points = [
    "It is certain",
    "Without a doubt",
    "You may rely on it",
    "Yes definitely",
    "It is decidedly so",
    "As I see it, yes",
    "Most likely",
    "Yes",
    "Outlook good",
    "Signs point to yes",
    "Reply hazy, try again",
    "Better not tell you now",
    "Ask again later",
    "Cannot predict now",
    "Concentrate and ask again",
    "Don't count on it",
    "Outlook not so good",
    "My sources say no",
    "Very doubtful",
    "My reply is no"
];

function myFunction() {

    const question = document.getElementById("clear").value.trim();
    const response = document.getElementById("response");
    const ball = document.getElementById("ball");

    // Check if the question ends with a question mark
    if (!question.endsWith("?")) {
        response.innerHTML = "Try Again!";
        response.style.fontSize = "22px";
        return;
    }

    const randomIndex = Math.floor(Math.random() * points.length);

    response.innerHTML = points[randomIndex];
    response.style.fontSize = "18px";

    ball.classList.remove("shake");
    void ball.offsetWidth;
    ball.classList.add("shake");

    clearTimeout(window.resetTimer);

    window.resetTimer = setTimeout(function() {
        response.innerHTML = "8";
        response.style.fontSize = "120px";
        document.getElementById("clear").value = "";
        ball.classList.remove("shake");
    }, 5000);
}