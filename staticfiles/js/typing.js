
document.addEventListener("DOMContentLoaded", function () {

    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    const words = [
        "Python Developer.","Django Developer.","Backend Developer.","Data Scientist.","AI Enthusiast."];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        typingElement.textContent = currentWord.substring(0, charIndex);

        let delay = deleting ? 45 : 100;

        if (!deleting && charIndex < currentWord.length) {

            charIndex++;

        } else if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            delay = 1600;

        } else if (deleting && charIndex > 0) {

            charIndex--;

        } else {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 400;
        }

        setTimeout(typeEffect, delay);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = words[0];
        return;
    }

    typeEffect();

});
