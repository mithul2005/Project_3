
const modal = document.getElementById('movie-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const closeBtn = document.querySelector('.close');


document.querySelectorAll('.movie-card').forEach(card => {
  card.addEventListener('click', () => {
    modalImage.src = card.getAttribute('data-image');
    modalTitle.textContent = card.getAttribute('data-title');
    modalDescription.textContent = card.getAttribute('data-description');
    modal.style.display = 'flex';
  });
});


closeBtn.onclick = function() {
  modal.style.display = 'none';
};


window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
}; 