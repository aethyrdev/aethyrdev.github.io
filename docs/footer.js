document.addEventListener("DOMContentLoaded", () => {
    const navbarHTML = `
        <footer class="footer">
            <div>
                <a href="mailto:aethyrdev@gmail.com" target="_blank" rel="noopener noreferrer">
                    <img src="images/mail.png" class="footer-link">
                </a>
                <a href="https://github.com/aethyrdev" target="_blank" rel="noopener noreferrer">
                    <img src="images/github-logo.svg" class="footer-link">
                </a>
                <a href="https://www.linkedin.com/in/adam-hendrickson-a604943a5/" target="_blank" rel="noopener noreferrer">
                    <img src="images/in-logo.png" class="footer-link">
                </a>
                <a href="https://aethyrdev.itch.io/" target="_blank" rel="noopener noreferrer">
                    <img src="images/itch-logo.svg" class="footer-link">
                </a>
            </div>
        </footer>
    `;

    document.body.insertAdjacentHTML("beforeend", navbarHTML);
});