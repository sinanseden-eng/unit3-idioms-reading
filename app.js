const solutions = [...document.querySelectorAll('.solution')];
const status = document.getElementById('reveal-count');
function updateCount() {
  status.textContent = `${solutions.filter(item => item.open).length} of ${solutions.length} revealed`;
  solutions.forEach(item => {
    item.closest('.idiom-card').querySelector('.card-state').textContent = item.open ? 'Revealed' : 'Take a guess';
  });
}
function hideAll() {
  solutions.forEach(item => { item.open = false; });
  updateCount();
}
solutions.forEach(item => item.addEventListener('toggle', updateCount));
document.getElementById('hide-all').addEventListener('click', hideAll);
// A fresh lesson always starts with answers hidden, including back/forward restores.
window.addEventListener('pageshow', hideAll);
const dialog = document.getElementById('photo-dialog');
let photoTrigger;
document.querySelectorAll('.photo-button').forEach(button => {
  button.addEventListener('click', () => {
    photoTrigger = button;
    const image = button.querySelector('img');
    const large = document.getElementById('large-photo');
    large.src = image.src;
    large.alt = image.alt;
    document.getElementById('photo-heading').textContent = `Photo clue ${button.dataset.photo}`;
    document.getElementById('large-question').textContent = button.closest('.idiom-card').querySelector('.question').textContent;
    dialog.showModal();
  });
});
document.getElementById('close-photo').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => photoTrigger?.focus());
