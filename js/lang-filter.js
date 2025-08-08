document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('.filter-button');
  const allSections = document.querySelectorAll('.lang-section');
  const showAll = document.getElementById('show-all-jobs');
  const jobsTrigger = document.getElementById('jobs-trigger');
  const dropdown = document.getElementById("jobs-dropdown");

  // Filtrage par langue
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-lang');
      allSections.forEach(section => {
        section.style.display = section.id === target ? "block" : "none";
      });
      dropdown.classList.add("invisible", "opacity-0");
    });
  });

  // Afficher toutes les sections
  if (showAll) {
    showAll.addEventListener('click', (e) => {
      e.preventDefault();
      allSections.forEach(section => section.style.display = "block");
      dropdown.classList.add("invisible", "opacity-0");
    });
  }

  // Menu déroulant visible au survol
  let hideTimeout;
  [dropdown, jobsTrigger].forEach(el => {
    if (!el) return;
    el.addEventListener("mouseenter", () => {
      clearTimeout(hideTimeout);
      dropdown.classList.remove("invisible", "opacity-0");
    });
    el.addEventListener("mouseleave", () => {
      hideTimeout = setTimeout(() => {
        dropdown.classList.add("opacity-0");
        setTimeout(() => dropdown.classList.add("invisible"), 300);
      }, 100);
    });
  });
});