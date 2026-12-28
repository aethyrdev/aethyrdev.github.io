document.addEventListener("DOMContentLoaded", () => {
    const projects = [
        {
            title: "Beyond The Nest",
            developer: "Silver Eclipse Studios",
            subtitle: "Gameplay Programmer / Unity (C#)",
            image: "images/beyond/beyond.png",
            overview: "Beyond The Nest is a 3D puzzle-movement game that presents the player with narrative driven puzzles scattered throughout suburban neighborhood homes and yards.",
            contributions: "Data driven item system, audio manager.",
            video: "https://www.youtube.com/embed/EP1dUNHPoDs?si=5Yq0rpmauOUW1F_s",
            itch: "",
            link: "beyondthenest.html"
        },
        {
            title: "Laughing Gas",
            developer: "Game Jam",
            subtitle: "Developer / Godot",
            image: "images/gas/gas.png",
            overview: "You are locked in a bunker until 6 AM. Weasel your way through a trove of enemies, fixing generators to keep yourself from suffocating in toxic gas.",
            contributions: "Modular scenes for procedural environment, player states, and flashlight mechanics.",
            video: "",
            itch: "https://ancientstraits.itch.io/laughing-gas",
            link: "laughinggas.html"
        },
        {
            title: "2100 Years After Humanity",
            developer: "Semester Project",
            subtitle: "Programmer / Unreal Engine 5",
            image: "images/21yah/21yah.png",
            overview: "",
            contributions: "Boss behavior and mechanics, mainly utilizing UE5's AI navigation. This includes a behavior tree, tasks for the boss to respond to the tree's state changes, a blueprint interface, and animation blueprints with state machines.",
            video: "https://www.youtube.com/embed/fY5yvkUZLyo",
            itch: "",
            link: "21yah.html"
        }
    ];

    const createProjectHTML = (project) => `
        <hr class="divider">
        <div class="card">
            <div class="card-left">
                <img src="${project.image}" class="project-img">
            </div>
            
            <div class="card-right">
                <h3 class="game-title">
                    ${project.title} <span class="game-subtitle">(${project.developer})</span>
                </h3>

                <h4 class="game-subtitle">${project.subtitle}</h4>

                <h4>Game Overview:</h4>
                <p>${project.overview}</p>

                <h4>Contributions:</h4>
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

            <div class="card-bottom">
                ${project.video ? `
                    <iframe 
                        width="720"
                        height="400"
                        src="${project.video}"
                        title=""
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>`
                : ''}
            </div>

        </div>
    `;

    const allProjectsHTML = projects.map(createProjectHTML).join("");
    
    const container = document.getElementById("projects-container");
    container.insertAdjacentHTML("beforeend", allProjectsHTML);
});
