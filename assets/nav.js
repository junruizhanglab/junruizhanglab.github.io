// Keep the current section marked as readers scroll or follow a bookmark.
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function markCurrentSection() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const line = document.querySelector('.masthead').offsetHeight + 40;
  const current = end ? sections.length - 1 :
    Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= line));
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', markCurrentSection, { passive: true });
window.addEventListener('resize', markCurrentSection);
window.addEventListener('pageshow', markCurrentSection);

for (const button of document.querySelectorAll('.research-toggle')) {
  const projects = document.getElementById(button.getAttribute('aria-controls'));
  projects.hidden = true;
  button.hidden = false;

  button.addEventListener('click', () => {
    const expanded = projects.hidden;
    projects.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
    markCurrentSection();
  });
}
