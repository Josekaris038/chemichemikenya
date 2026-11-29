/* =========================================
   CHEMICHEMI YA TUMAINI WELLNESS CENTRE
   Main JavaScript
   ========================================= */


/* MOBILE NAVIGATION */
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

if (menuButton && nav) {

  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute(
      'aria-label',
      open ? 'Close menu' : 'Open menu'
    );
  });

  nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('open');

      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');

    });

  });

}


/* DYNAMIC COPYRIGHT YEAR */
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* WHATSAPP CONTACT FORM */
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

if (form) {

  form.addEventListener('submit', event => {

    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const topic = data.get('topic') || '';
    const userMessage = data.get('message') || '';

    const message = [
      'Hello Chemichemi ya Tumaini Wellness Centre.',
      '',
      'My name is: ' + name,
      'My phone number: ' + phone,
      'Enquiry: ' + topic,
      'Message: ' + (
        userMessage || 'I would like to speak with your team.'
      )
    ].join('\n');

    const whatsappUrl =
      'https://wa.me/254792979255?text=' +
      encodeURIComponent(message);

    if (status) {
      status.textContent =
        'Opening WhatsApp with your enquiry. Please review and press Send in WhatsApp.';
    }

    window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );

  });

}