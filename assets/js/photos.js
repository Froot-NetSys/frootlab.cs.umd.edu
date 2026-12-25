const viewer = document.querySelector('.enlargement');
const fullPhoto = viewer.querySelector('img');

document.querySelectorAll('.story .photo').forEach(button => {
  button.addEventListener('click', () => {
    const photo = button.querySelector('img');
    fullPhoto.src = photo.currentSrc;
    fullPhoto.alt = photo.alt;
    viewer.showModal();
  });
});

viewer.addEventListener('click', () => viewer.close());
