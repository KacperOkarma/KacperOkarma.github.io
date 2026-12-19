const projects = [
    {
        title: "PC Hardware & Diagnostics",
        image: "images/hardware.png",
        alt: "PC hardware assembly and diagnostics",
        description: "PC assembly, upgrades, maintenance, and troubleshooting of hardware faults. Experience with BIOS/UEFI, operating systems, and diagnostic tools (INF.02).",
        tools: ["INF.02", "BIOS/UEFI", "Windows"],
        link: ""
    },
    {
        title: "Networking & Fiber Optics",
        image: "images/networking.png",
        alt: "Networking switches, routers and fiber optics",
        description: "Configuring switches, routers, and structured cabling. Administration of Windows Server and Linux servers, alongside hands-on fiber optic splicing (INF.02).",
        tools: ["Windows Server", "Linux", "Fiber Optics"],
        link: ""
    },
    {
        title: "Electronics & Circuit Simulation",
        image: "images/electronics.png",
        alt: "Electronic circuit simulation and measurements",
        description: "Analyzing electrical circuits, taking laboratory measurements, and verifying designs before building. Using PSpice / MicroSim Schematics, spreadsheets, and scientific calculators.",
        tools: ["PSpice", "MicroSim", "Spreadsheets"],
        link: ""
    },
    {
        title: "Web Development",
        image: "images/webdev.png",
        alt: "Web development and databases",
        description: "Building responsive websites, basic backends, and relational databases. Working with HTML, CSS, JavaScript, PHP, and SQL (INF.03).",
        tools: ["HTML/CSS", "JavaScript", "PHP & SQL"],
        link: ""
    },
    {
        title: "Programming & Scripting",
        image: "images/programming.png",
        alt: "Programming and scripting in Python and C++",
        description: "Writing calculation scripts, automation tools, and console applications. Using Python, C++, and version control with Git and GitHub.",
        tools: ["Python", "C++", "Git & GitHub"],
        link: ""
    },
    {
        title: "Game Dev & Unity",
        image: "images/tank.png",
        alt: "Screenshot from the game Tank made in Unity",
        description: "Building 2D and 3D games in Unity using C#. Hands-on experience with projects including a 3D tank game, a 2D vertical space shooter, and 3D map exploration.",
        tools: ["Unity", "C#", "2D/3D"],
        link: ""
    }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";
    const toolsHTML = project.tools.map(tool => `<span class="tool">${tool}</span>`).join(", ");
    const buttonHTML = project.link
        ? `<a class="btn" href="${project.link}" target="_blank" rel="noopener noreferrer">View Details</a>`
        : "";

    card.innerHTML = `
        <img src="${project.image}" alt="${project.alt}">
        <h3>${project.title}</h3>
        <p class="tools"><strong>Tools:</strong> ${toolsHTML}</p>
        <p>${project.description}</p>
        ${buttonHTML}
    `;
    projectList.appendChild(card);
});
