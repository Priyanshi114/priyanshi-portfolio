// Select elements for animation
const revealElements = document.querySelectorAll(
  "#about, #skills, #projects, #contact, .skill-card, .project-card",
);

// Add reveal class
revealElements.forEach(function (element) {
  element.classList.add("reveal");
});

// Create observer
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

// Observe all selected elements
revealElements.forEach(function (element) {
  observer.observe(element);
});

// Mobile navigation menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    // Change hamburger icon when menu opens/closes
    menuToggle.textContent = navLinks.classList.contains("show") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    try {
        const response = await fetch("https://priyanshi-portfolio-backend.onrender.com/api/contact", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Something went wrong.");
            return;
        }

        alert(result.message);

        contactForm.reset();

    } catch (error) {
        console.error("Error sending message:", error);

        alert("Could not send your message. Please try again.");
    }
});