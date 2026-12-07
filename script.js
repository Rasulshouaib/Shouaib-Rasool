const modal = document.querySelector('.video-modal');
const videoWrap = document.querySelector('.video-wrap');
const closeButton = document.querySelector('.modal-close');

function openDriveVideo(fileId) {
  videoWrap.innerHTML = `<iframe src="https://drive.google.com/file/d/${fileId}/preview" allow="autoplay; fullscreen" allowfullscreen title="Portfolio video"></iframe>`;
  modal.showModal();
}

document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => openDriveVideo(card.dataset.drive));
});

closeButton.addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener('close', () => {
  videoWrap.innerHTML = '';
});

document.querySelector('#year').textContent = new Date().getFullYear();
