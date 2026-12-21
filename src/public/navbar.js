document.addEventListener("DOMContentLoaded", () => {
    const navbarHTML = `
        <style>
            .navbar {
                display: flex;
                justify-content: space-between;
                align-items: center;

                background-color: PowderBlue;
            }

            .link {
                margin: 15px 25px 15px 25px;
                text-decoration: none;
                font-size: 1.2rem;
                color: DarkSlateGray;
            }

            .link:hover {
                color: SlateGray;
            }

            .logo {
                font-size: 1.5rem;
            }

        </style>

        <nav class="navbar">
            <a href="/index.html" class="link logo">Adam Hendrickson</a>
            <div>
                <a href="/index.html" class="link">Projects</a>
                <a href="/blog.html" class="link">Blog</a>
                <a href="/resume.html" class="link">Resume</a>
                <a href="/about.html" class="link">About</a>
            </div>
        </nav>
    `;

    document.body.insertAdjacentHTML("afterbegin", navbarHTML);
});