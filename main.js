const RELEASES = 'https://github.com/ahmedmohamed17092011-dot/Apps/releases/download/v1.0.0/';

function download(fileName) {
  const url = fileName.endsWith('.zip') ? RELEASES + fileName : fileName;
  const a = document.createElement('a');
  a.href = encodeURI(url);
  a.setAttribute('download', fileName);
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

document.querySelectorAll('.dl').forEach((btn) => {
  const main = btn.querySelector('.dl-main');
  const original = main.textContent;

  btn.addEventListener('click', () => {
    btn.disabled = true;
    main.textContent = 'جارٍ بدء التحميل';
    setTimeout(() => {
      download(btn.dataset.file);
      btn.classList.add('done');
      main.textContent = 'تم بدء التحميل';
      setTimeout(() => {
        btn.classList.remove('done');
        main.textContent = original;
        btn.disabled = false;
      }, 3000);
    }, 800);
  });
});
