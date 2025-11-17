// Function to enable smooth scrolling when clicking navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default anchor click behavior

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Scroll smoothly to the target section
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log("AI Afterlife Backup website script loaded successfully.");