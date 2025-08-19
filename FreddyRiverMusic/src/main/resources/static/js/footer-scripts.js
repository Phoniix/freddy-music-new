document.addEventListener('DOMContentLoaded', () => {
  const headerTarget = document.getElementById('footer-placeholder');
  let footerFilePath = '/src/main/resources/static/fragments/footer.html';

  if (headerTarget) {
    fetch(footerFilePath)
      .then(res => res.text())
      .then(html => {
        headerTarget.innerHTML = html;
      });
  }
});