document.addEventListener('DOMContentLoaded', () => {
  const headerTarget = document.getElementById('header-placeholder');
  let headerFilePath = '/src/main/resources/static/fragments/header.html';

  if (headerTarget) {
    fetch(headerFilePath)
      .then(res => res.text())
      .then(html => {
        headerTarget.innerHTML = html;
      });
  }
});