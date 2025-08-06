// Scroll reveal animation or more interactive JS features
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.category-card');
  elements.forEach(el => {
    el.addEventListener('mouseover', () => {
      el.classList.add('animate__pulse');
    });
    el.addEventListener('mouseout', () => {
      el.classList.remove('animate__pulse');
    });
  });
});
