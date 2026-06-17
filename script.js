document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. Typewriter Effect for Hero Subtitle ---
    const texts = ["Finance Professional", "CMA Finalist", "MBA at XIMB"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    let isDeleting = false;
    
    const typeWriterElement = document.getElementById("typewriter");
    
    // Add cursor span
    const cursorSpan = document.createElement("span");
    cursorSpan.classList.add("cursor");
    cursorSpan.innerHTML = "&nbsp;";
    
    function type() {
        if (count === texts.length) {
            count = 0; // Loop back to the start
        }
        
        currentText = texts[count];
        
        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }
        
        typeWriterElement.textContent = letter;
        typeWriterElement.appendChild(cursorSpan);
        
        // Typing speeds
        let typeSpeed = isDeleting ? 50 : 100;
        
        // When word is fully typed
        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start typing effect
    setTimeout(type, 1000);

    // --- 2. Intersection Observer for Scroll Animations ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px" 
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});