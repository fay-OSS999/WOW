document.addEventListener('DOMContentLoaded', () => {
  fetch('data/jobs.json')
    .then(response => response.json())
    .then(jobs => {
      jobs.forEach(job => {
        // Extraire le code langue à 2 lettres maj (ex: 🇸🇪 -> SE)
        const langCode = getLangCode(job.lang);
        const container = document.getElementById(`${langCode}-jobs`);
        
        if (!container) {
          console.warn(`⚠️ Section manquante pour la langue : ${langCode}`);
          return;
        }

        const card = createJobCard(job);
        container.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Erreur chargement jobs:', error);
    });
});

function getLangCode(emoji) {
  const emojiToCode = {
    '🇬🇧': 'EN',
    '🇧🇪': 'NL',
    '🇫🇷': 'FR',
    '🇸🇪': 'SE',
    '🇳🇴': 'NO',
    '🇩🇰': 'DK'
  };
  return emojiToCode[emoji] || 'EN';
}

function createJobCard(job) {
  const card = document.createElement('div');
  card.className = 'bg-white rounded-lg shadow-md p-6 max-w-2xl w-full';

  const img = document.createElement('img');
  img.src = job.image || 'img/logo-wow.png';
  img.alt = job.title;
  img.className = 'w-full h-64 object-cover rounded-md mb-4';

  const title = document.createElement('h3');
  title.className = 'text-xl font-semibold text-blue-700 mb-2';
  title.textContent = job.title;

  const published = document.createElement('p');
  published.className = 'text-sm mb-2';
  const date = new Date(job.date);
  published.innerHTML = `<strong>Published:</strong> ${isNaN(date) ? "Unknown" : date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })}`;

  const desc = document.createElement('p');
  desc.className = 'text-gray-700 mb-4';
  desc.textContent = job.description;

  const button = document.createElement('a');
  button.href = job.url;
  button.target = '_blank';
  button.className = 'bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition';
  button.textContent = 'Read more';

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(published);
  card.appendChild(desc);
  card.appendChild(button);

  return card;
}
