const roles = [
  "Web Developer",
  "Graphics Designer",
  "Affiliate Marketer", 
  "Creative Professional",
  "Tech Bro", 
  "Musician", 
  "Gamer"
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