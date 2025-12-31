// Main JavaScript file for the application
document.addEventListener('DOMContentLoaded', () => {
  // Handle tab switching
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Deactivate all tabs and hide all content
      tabs.forEach(t => {
        t.classList.remove('tab-active');
        t.classList.remove('bg-primary', 'text-white');
        t.classList.add('text-text-secondary', 'hover:text-text-main', 'hover:bg-zinc-100', 'dark:hover:bg-zinc-700');
      });
      tabContents.forEach(c => c.classList.add('hidden'));

      // Activate the clicked tab and show its content
      tab.classList.add('tab-active', 'bg-primary', 'text-white');
      tab.classList.remove('text-text-secondary', 'hover:text-text-main', 'hover:bg-zinc-100', 'dark:hover:bg-zinc-700');
      const target = document.querySelector(tab.dataset.target);
      if (target) {
        target.classList.remove('hidden');
      }
    });
  });
});
