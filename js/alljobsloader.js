document.addEventListener("DOMContentLoaded", function () {
  fetch("data/jobs.json")
    .then((res) => res.json())
    .then((jobs) => {
      const emojiToCode = {
        '🇬🇧': 'EN',
        '🇧🇪': 'NL',
        '🇫🇷': 'FR',
        '🇸🇪': 'SE',
        '🇳🇴': 'NO',
        '🇩🇰': 'DK'
      };

      // Grouper et trier les jobs par langue et date décroissante
      const jobsByLang = {};
      jobs.forEach((job) => {
        const langCode = emojiToCode[job.lang] || null;
        if (!langCode || !job.date) return;
        if (!jobsByLang[langCode]) jobsByLang[langCode] = [];
        jobsByLang[langCode].push(job);
      });
      Object.keys(jobsByLang).forEach(lang => {
        jobsByLang[lang].sort((a, b) => new Date(b.date) - new Date(a.date));
      });

      // Générer les cartes
      Object.entries(jobsByLang).forEach(([langCode, jobsList]) => {
        const container = document.getElementById(`${langCode}-jobs`);
        if (!container) return;
        container.innerHTML = jobsList.map(job => `
          <div class="job-card animate-fadein">
            <img src="${job.image || 'img/logo-wow.png'}" alt="${job.title || ''}" />
            <div class="content">
              <h3 class="text-lg font-semibold text-blue-700 mb-2">${job.title || 'Job offer'}</h3>
              <p class="text-xs text-gray-500 mb-2">
                <strong>Published:</strong> ${job.date ? new Date(job.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }) : ''}
              </p>
              <p class="text-gray-700 text-sm mb-4">${job.description || ''}</p>
              <a href="${job.url || '#'}" target="_blank" class="btn-secondary">Read more</a>
            </div>
          </div>
        `).join('');
      });
    })
    .catch((err) => console.error("Erreur chargement jobs:", err));
});