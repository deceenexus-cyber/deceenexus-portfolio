const roles = [
  "Web Developer",
  "Graphic Designer",
  "Creative Professional"
];

const typedRole = document.getElementById("typed-role");

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typedRole.textContent = currentRole.slice(0, characterIndex);

  let delay = isDeleting ? 55 : 105;

  if (!isDeleting && characterIndex === currentRole.length) {
    isDeleting = true;
    delay = 1400;
  } else if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeRole, delay);
}

typeRole();

lucide.createIcons();

// Keep the mobile navigation state accessible and close the menu after a section is selected.
const menuToggle = document.getElementById("menu-toggle");
const navigationLinks = document.querySelectorAll(".nav-links a");

if (menuToggle) {
  menuToggle.addEventListener("change", () => {
    menuToggle.setAttribute("aria-expanded", String(menuToggle.checked));
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.checked = false;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
