(() => {
  const dialog = document.createElement('dialog');
  dialog.id = 'wf-access-dialog';
  dialog.setAttribute('aria-labelledby', 'wf-access-message');
  dialog.setAttribute('closedby', 'any');
  dialog.innerHTML = `
    <p id="wf-access-message">请联系黄清文申请权限</p>
    <form method="dialog"><button type="submit" autofocus>关闭</button></form>
  `;
  const contact = document.getElementById('interview-contact-content')?.content;
  if (contact) {
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    caption.append('微信扫码，或致电 ', contact.querySelector('.finale-contact-phone').cloneNode(true));
    figure.append(contact.querySelector('.finale-contact-qr img').cloneNode(true), caption);
    dialog.querySelector('form').before(figure);
  }
  document.body.append(dialog);

  document.addEventListener('click', event => {
    if (!event.target.closest('[data-access-required]')) return;
    event.preventDefault();
    dialog.showModal();
  });
  window.addEventListener('popstate', () => dialog.close());
})();
