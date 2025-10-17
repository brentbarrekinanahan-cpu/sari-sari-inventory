document.addEventListener("DOMContentLoaded", () => {
    const dashboardSection = document.querySelector(".side-summary");
    const manageSection = document.querySelector("#stock-management");

    // Hide manage section initially
    manageSection.style.display = "none";

    // Sidebar buttons
    const dashboardBtn = document.getElementById("dashboard");
    const manageBtn = document.getElementById("manage");

    // When "Dashboard" is clicked → hide manage overlay
    dashboardBtn.addEventListener("click", () => {
        manageSection.style.display = "none";
    });

    // When "Manage" is clicked → show overlay over dashboard
    manageBtn.addEventListener("click", () => {
        manageSection.style.display = "block";
    });

    const sections = {
        dashboard: document.querySelector(".side-summary"),
        storage: document.querySelector("#inventory"),
        sales: document.querySelector("#stock-management"),
        manage: document.querySelector("#stock-management") // you can replace this later
    };

    // Hide all sections except the dashboard by default
    Object.values(sections).forEach(sec => sec.style.display = "none");
    sections.dashboard.style.display = "block";

    // Add event listeners to sidebar buttons
    document.getElementById("dashboard").addEventListener("click", () => showSection("dashboard"));
    document.getElementById("storage").addEventListener("click", () => showSection("storage"));
    document.getElementById("sales").addEventListener("click", () => showSection("sales"));
    document.getElementById("manage").addEventListener("click", () => showSection("manage"));

    // Function to show a section and hide others
    function showSection(name) {
        for (let key in sections) {
            sections[key].style.display = key === name ? "block" : "none";
        }
    }






});