const saveButton = document.querySelector('.save-button');
const dialog = document.querySelector('.dialog');

if (saveButton && dialog) {
  saveButton.addEventListener('click', () => {
    dialog.showModal();
  });
}
