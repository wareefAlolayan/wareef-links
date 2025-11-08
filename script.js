// --- JAVASCRIPT FOR TYPING EFFECT ---
        
const targetText = "Wareef Alolayan";
const targetElement = document.getElementById('name-output');
let index = 0;

function typeWriter() {
    // Add the 'typing' class to enable the blinking cursor animation via CSS
    targetElement.classList.add('typing');

    if (index < targetText.length) {
        targetElement.textContent += targetText.charAt(index);
        index++;
        // Adjust the speed (100ms) to control how fast the text appears
        setTimeout(typeWriter, 100); 
    } else {
        // Remove the 'typing' class once done to stop the blinking cursor
        targetElement.classList.remove('typing');
    }
}

// Start the typing effect when the HTML content is fully loaded
document.addEventListener('DOMContentLoaded', typeWriter);