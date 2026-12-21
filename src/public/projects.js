document.addEventListener("DOMContentLoaded", () => {
    const projects = [
        {
            title: "Beyond The Nest",
            developer: "Silver Eclipse Studios",
            subtitle: "Unity (C#) / Gameplay Programmer",
            image: "images/beyond.png",
            overview: "Bird, Watching is a 3D puzzle-movement game that presents the player with narrative driven puzzles scattered throughout suburban neighborhood homes and yards. Being a bird, every home becomes a playground seen through a free, playful lens, different from what the player is accustomed to in real life.",
            contributions: "Data driven item system, audio manager.",
            link: "",
            itch: ""
        },
        {
            title: "Laughing Gas",
            developer: "Game Jam",
            subtitle: "Godot / Programmer",
            image: "images/gas.png",
            overview: "",
            contributions: "Game Jam project.",
            link: "",
            itch: "https://ancientstraits.itch.io/laughing-gas"
        }
    ];

    const createProjectHTML = (project) => `
        <hr class="divider">
        <div class="container">
            <div class="card-left">
                <img src="${project.image}" class="project-img">

                <div class="textbox">
                    <h2>${project.title}</h2>
                    <h3 class="developer-name">(${project.developer})</h3>
                    <p>${project.subtitle}</p>
                </div>
            </div>
            
            <div class="card-right">
                <h2 class="game-title">
                    ${project.title} <span class="developer-name">(${project.developer})</span>
                </h2>

                <h3>Game Overview</h3>
                <p>${project.overview}</p>

                <h3>Contributions</h3>
                <p>${project.contributions}</p>

                <div class="button-group">
                    <a href="${project.link}" class="button">View Project</a>
                    ${project.itch ? `
                        <a href="${project.itch}">
                            <img src="images/itch.svg" class="itch"/>
                        </a>`
                    : ''}
                </div>
            </div>
        </div>
    `;

    const allProjectsHTML = projects.map(createProjectHTML).join("");
    
    const container = document.getElementById("projects-container");
    container.insertAdjacentHTML("beforeend", allProjectsHTML);
});
