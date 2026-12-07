// ========================================
// LEARNHUB - COMPLETE JAVASCRIPT
// ========================================


// 1. LOGIN / DASHBOARD
// Called when clicking "Login"

function showLoginForm() {
    const welcomeSection = document.getElementById("welcome");
    const dashboardSection = document.getElementById("dashboard");

    // Hide other sections
    hideSection("courses");
    hideSection("roadmaps");
    hideSection("about");
    hideSection("contact");

    if (welcomeSection) {
        welcomeSection.style.display = "none";
    }

    if (dashboardSection) {
        dashboardSection.style.display = "block";
        dashboardSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        console.error("Dashboard section not found!");
    }
}


// 2. COURSES AND ROADMAPS
// Called when clicking "Courses" or "Start Learning Now"

function showCourses() {
    const welcomeSection = document.getElementById("welcome");
    const dashboardSection = document.getElementById("dashboard");
    const coursesSection = document.getElementById("courses");
    const roadmapsSection = document.getElementById("roadmaps");

    // Hide other sections
    hideSection("about");
    hideSection("contact");

    if (welcomeSection) {
        welcomeSection.style.display = "none";
    }

    if (dashboardSection) {
        dashboardSection.style.display = "none";
    }

    // Display Courses
    if (coursesSection) {
        coursesSection.style.display = "block";
        coursesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        console.error("Courses section not found!");
    }

    // Display Roadmaps
    if (roadmapsSection) {
        roadmapsSection.style.display = "block";
    }
}


// 3. ABOUT SECTION
// Called when clicking "About"

function showAbout() {
    const welcomeSection = document.getElementById("welcome");
    const dashboardSection = document.getElementById("dashboard");
    const aboutSection = document.getElementById("about");

    // Hide other sections
    hideSection("courses");
    hideSection("roadmaps");
    hideSection("contact");

    if (welcomeSection) {
        welcomeSection.style.display = "none";
    }

    if (dashboardSection) {
        dashboardSection.style.display = "none";
    }

    // Display About
    if (aboutSection) {
        aboutSection.style.display = "block";
        aboutSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        console.error("About section not found!");
    }
}


// 4. CONTACT SECTION
// Called when clicking "Contact Us"

function showContact() {
    const welcomeSection = document.getElementById("welcome");
    const dashboardSection = document.getElementById("dashboard");
    const contactSection = document.getElementById("contact");

    // Hide other sections
    hideSection("courses");
    hideSection("roadmaps");
    hideSection("about");

    if (welcomeSection) {
        welcomeSection.style.display = "none";
    }

    if (dashboardSection) {
        dashboardSection.style.display = "none";
    }

    // Display Contact
    if (contactSection) {
        contactSection.style.display = "block";

        // Scroll after displaying the section
        contactSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        console.error(
            "Contact section not found! Check that your HTML uses id='contact'."
        );
    }
}


// 5. COMMON HIDE FUNCTION
// Hides a section by its ID

function hideSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.style.display = "none";
    }
}


// 6. HOME / WELCOME PAGE
// Optional: Call this when clicking the Home link

function showHome() {
    const welcomeSection = document.getElementById("welcome");
    const dashboardSection = document.getElementById("dashboard");

    // Hide other sections
    hideSection("courses");
    hideSection("roadmaps");
    hideSection("about");
    hideSection("contact");
    hideSection("dashboard");

    if (welcomeSection) {
        welcomeSection.style.display = "block";
        welcomeSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function exploreTech(techName) {
    // 1. Look for an existing container on the page
    let subtopicsContainer = document.getElementById('subtopics-container');

    // 2. If it doesn't exist, create it dynamically so it displays on screen
    if (!subtopicsContainer) {
        subtopicsContainer = document.createElement('div');
        subtopicsContainer.id = 'subtopics-container';
        subtopicsContainer.style.margin = "20px";
        subtopicsContainer.style.padding = "20px";
        subtopicsContainer.style.background = "#1e1e1e";
        subtopicsContainer.style.color = "#fff";
        subtopicsContainer.style.borderRadius = "8px";
        document.body.appendChild(subtopicsContainer);
    }
}

function showRoadmaps() {
    // Hide other sections if needed, or simply display the roadmaps section
    const roadmapsSection = document.getElementById('roadmaps');
    if (roadmapsSection) {
        roadmapsSection.style.display = 'block';

        // Optional: Smooth scroll down to the roadmaps section
        roadmapsSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}


