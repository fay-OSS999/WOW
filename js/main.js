// Gestion du menu mobile
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

// Chargement dynamique des offres via JSON
fetch('data/jobs.json')
  .then(response => response.json())
  .then(jobs => {
    const container = document.getElementById('jobs-container');
    if (!container) {
      console.error('jobs-container introuvable');
      return;
    }

    jobs.forEach(job => {
      const li = document.createElement('li');
      li.className = 'splide__slide';

      li.innerHTML = `
        <div class="bg-white border border-gray-200 rounded-lg shadow-md w-[280px] mx-auto p-4 flex flex-col min-h-[460px]">
          <img src="${job.image}" alt="${job.title}" class="h-40 w-full object-cover rounded mb-4">
          <h3 class="text-lg font-bold text-[#2D72C4] mb-2">${job.lang} ${job.title}</h3>
          <p class="text-sm text-gray-700 mb-4 flex-grow">${job.description}</p>
          <div class="mt-auto text-center">
            <a href="${job.url}" target="_blank" class="text-[#2D72C4] font-semibold hover:underline">Read more</a>
          </div>
        </div>
      `;

      container.appendChild(li);
    });

    // Initialisation de Splide après insertion des cartes
    const splide = new Splide('#job-carousel', {
      type: 'slide',
      perPage: 5,
      gap: '1rem',
      arrows: false, // on gère les flèches personnalisées
      padding: { left: '2rem', right: '2rem' },
      breakpoints: {
        1024: { perPage: 3 },
        768: { perPage: 1, focus: 'center' }
      }
    });

    splide.mount();

    // Flèches personnalisées
    document.querySelector('.custom-prev')?.addEventListener('click', () => splide.go('<'));
    document.querySelector('.custom-next')?.addEventListener('click', () => splide.go('>'));
  })
  .catch(error => {
    console.error('❌ Failed to load jobs:', error);
  });

// Affichage dynamique de l’année dans le footer
const currentYear = new Date().getFullYear();
document.getElementById('footer-date').textContent =
  `© 2019 – ${currentYear} World Online Work. All rights reserved.`;
