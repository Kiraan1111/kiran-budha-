const modal = document.getElementById('destinationModal');
const modalImage = document.getElementById('destinationModalImage');
const modalTag = document.getElementById('destinationModalTag');
const modalTitle = document.getElementById('destinationModalTitle');
const modalDescription = document.getElementById('destinationModalDescription');
const modalHighlights = document.getElementById('destinationModalHighlights');
const modalClose = document.getElementById('destinationModalClose');

const destinationCards = document.querySelectorAll('.destination-card');

destinationCards.forEach((card) => {
  card.addEventListener('click', () => {
    modalTag.textContent = card.dataset.tag;
    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
    modalImage.src = card.dataset.image;
    modalImage.alt = `${card.dataset.title} destination`;
    modalHighlights.replaceChildren();
    card.dataset.highlights.split('|').forEach((highlight) => {
      const item = document.createElement('li');
      item.textContent = highlight;
      modalHighlights.append(item);
    });
    modal.showModal();
  });
});

modalClose.addEventListener('click', () => {
  modal.close();
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

modal.addEventListener('cancel', (event) => {
  event.preventDefault();
  modal.close();
});
