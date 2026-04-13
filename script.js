document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio loaded successfully.");
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if(this.getAttribute('href') === "#") return;
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            // Update active state in nav
            document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
            if(this.classList.contains('nav-links')) {
                this.classList.add('active');
            }
        });
    });

    // Typewriter effect
    const textArray = ["Web Developer", "Problem Solver"];
    let textIndex = 0;
    let charIndex = 0;
    const typeDelay = 100;
    const eraseDelay = 50;
    const newTextDelay = 2000;
    const typewriter = document.getElementById("changing-text");

    function type() {
        if (charIndex < textArray[textIndex].length) {
            typewriter.textContent += textArray[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typeDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typewriter.textContent = textArray[textIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, eraseDelay);
        } else {
            textIndex++;
            if (textIndex >= textArray.length) textIndex = 0;
            setTimeout(type, typeDelay + 500);
        }
    }

    if (typewriter) {
        setTimeout(type, newTextDelay + 250);
    }
});
