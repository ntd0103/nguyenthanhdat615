// animated-link.js
// Adds animated text effect to post links on click

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.post-card a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      // Only animate if not middle-click or ctrl/cmd+click
      if (e.button !== 0 || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const text = link.textContent;
      link.classList.add('running-text');
      let i = 0;
      function animate() {
        link.textContent = text.slice(0, i) + '_';
        i++;
        if (i <= text.length) {
          setTimeout(animate, 40);
        } else {
          link.textContent = text;
          window.location = link.href;
        }
      }
      animate();
    });
  });
});
