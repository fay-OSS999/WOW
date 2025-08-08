function createNewsCard(news) {
  const li = document.createElement('li');
  li.className = 'splide__slide';

  li.innerHTML = `
    <div class="bg-white border border-gray-200 rounded-lg shadow-md w-[280px] mx-auto p-4 flex flex-col min-h-[460px]">
      <img src="${news.image}" alt="${news.title}" class="h-40 w-full object-cover rounded mb-4">
      <h3 class="text-lg font-bold text-[#2D72C4] mb-2">${news.title}</h3>
      <p class="text-sm text-gray-700 mb-4 flex-grow">${news.description}</p>
      <a href="${news.url}" target="_blank" class="text-[#2D72C4] font-semibold hover:underline text-center block">Read more</a>
    </div>
  `;

  return li;
}

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('news-container');

  try {
    const response = await fetch('data/news.json');
    const newsList = await response.json();

    newsList.forEach(news => {
      container.appendChild(createNewsCard(news));
    });

    new Splide('#news-carousel', {
      type: 'slide',
      perPage: 4,
      perMove: 1,
      gap: '2rem',
      padding: { left: '80px', right: '80px' },
      trimSpace: false,
      breakpoints: {
        1280: {
          perPage: 3
        },
        1024: {
          perPage: 2
        },
        768: {
          perPage: 1,
          focus: 'center',
          gap: '1rem',
          padding: { left: '50px', right: '50px' }
        }
      }
    }).mount();
    
  } catch (error) {
    console.error('❌ Failed to load news:', error);
  }
});
