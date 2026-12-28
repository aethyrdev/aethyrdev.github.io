document.addEventListener("DOMContentLoaded", () => {
    const navbarHTML = `
        <nav class="navbar">
            <a href="/index.html" class="link logo">Adam Hendrickson</a>
            <div>
                <a href="/index.html" class="link">Projects</a>
                <a href="/blog.html" class="link">Blog</a>
                <a href="resume.pdf" target="_blank" rel="noopener" class="link">Resume</a>
                <a href="/about.html" class="link">About</a>
            </div>
        </nav>
    `;

    document.body.insertAdjacentHTML("afterbegin", navbarHTML);
});