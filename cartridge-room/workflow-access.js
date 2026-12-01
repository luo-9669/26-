(() => {
  const dialog = document.createElement('dialog');
  dialog.id = 'wf-access-dialog';
  dialog.setAttribute('aria-labelledby', 'wf-access-message');
  dialog.setAttribute('closedby', 'any');
  dialog.innerHTML = `
    <p id="wf-access-message">请联系黄清文申请权限</p>
    <form method="dialog"><button type="submit" autofocus>关闭</button></form>
  `;
  document.body.append(dialog);

  document.addEventListener('click', event => {
    if (event.target.closest('[data-access-required]')) dialog.showModal();
  });
  window.addEventListener('popstate', () => dialog.close());
})();
