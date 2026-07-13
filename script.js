// CONFIGURAÇÃO RÁPIDA: substitua pelos dados oficiais da Bella Padaria.
const BUSINESS = {
  whatsapp: "551144481468", // Número informado pela Bella Padaria
  whatsappMessage: "Olá! Vim pelo site da Bella Padaria e gostaria de fazer um pedido.",
};

const header = document.querySelector('.header');
const menu = document.querySelector('.menu');
const toggle = document.querySelector('.menu-toggle');

function updateHeader(){ header.classList.toggle('scrolled', window.scrollY > 24); }
updateHeader();
window.addEventListener('scroll', updateHeader, {passive:true});

toggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  toggle?.setAttribute('aria-expanded','false');
}));

document.querySelectorAll('.js-whatsapp').forEach(link => {
  if (BUSINESS.whatsapp) {
    link.href = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(BUSINESS.whatsappMessage)}`;
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      document.querySelector('#contato')?.scrollIntoView({behavior:'smooth'});
      setTimeout(() => alert('Adicione o número oficial do WhatsApp no arquivo script.js para ativar este botão.'), 450);
    });
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();

const dialog = document.querySelector('.lightbox');
const dialogImage = dialog?.querySelector('img');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  if (!dialog || !dialogImage) return;
  dialogImage.src = item.dataset.image;
  dialog.showModal();
}));
dialog?.querySelector('.lightbox-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
