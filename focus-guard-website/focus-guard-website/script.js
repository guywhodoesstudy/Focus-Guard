const downloadButton = document.querySelector('.button-primary');

if (downloadButton) {
  downloadButton.addEventListener('click', () => {
    downloadButton.textContent = 'Downloading...';

    window.setTimeout(() => {
      downloadButton.textContent = 'Download extension';
    }, 1800);
  });
}
