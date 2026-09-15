const grid = document.querySelector('#project-grid');
const tabs = document.querySelectorAll('.tab');
const sortButtons = document.querySelectorAll('.sort-btn');
const count = document.querySelector('#project-count');

let activeCategory = 'all';
let activeSort = 'desc';

function getProjectYear(project) {
  const year = Number.parseInt(project.year, 10);
  return Number.isNaN(year) ? 0 : year;
}

function sortProjects(projects) {
  return [...projects].sort((a, b) => {
    const yearA = getProjectYear(a);
    const yearB = getProjectYear(b);

    if (yearA === yearB) {
      return a.title.localeCompare(b.title);
    }

    return activeSort === 'asc' ? yearA - yearB : yearB - yearA;
  });
}

function renderProjects(category = activeCategory) {
  activeCategory = category;

  const filtered = category === 'all'
    ? PROJECTS
    : PROJECTS.filter((project) => (project.categories || [project.category]).includes(category));

  const sorted = sortProjects(filtered);

  count.textContent = sorted.length;
  grid.innerHTML = sorted.map((project) => `
    <article class="project-card" data-category="${(project.categories || [project.category]).join(' ')}">
      <a class="project-image" href="project.html?id=${project.id}" aria-label="${project.title} detail page">
        <img src="${project.cover}" alt="${project.title} 대표 이미지" loading="lazy" onerror="this.src='assets/images/placeholder.svg'" />
      </a>
      <div class="project-meta">
        <span>${project.year}</span>
        <h2>${project.title}</h2>
        <p>${project.role}</p>
      </div>
    </article>
  `).join('');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
    renderProjects(tab.dataset.filter);
  });
});

sortButtons.forEach((button) => {
  button.addEventListener('click', () => {
    sortButtons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    activeSort = button.dataset.sort;
    renderProjects(activeCategory);
  });
});

renderProjects();
