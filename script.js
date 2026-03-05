const mail = document.getElementById('mail');
mail.addEventListener('mouseenter', function() {
  mail.style.color = '#7529d1ff';
});
mail.addEventListener('mouseleave', function() {
  mail.style.color = '';
});


const foto = document.getElementById('foto');
  foto.addEventListener('mouseenter', () => {
      foto.style.transform = 'scale(1.2)';
  });

  foto.addEventListener('mouseleave', () => {
      foto.style.transform = 'scale(1)';
  });


const whatsapp = document.getElementById('Whatsapp');
const tooltipWhatsapp = document.getElementById('tooltipWhatsapp');
let timerWhatsapp;

whatsapp.addEventListener('mouseenter', (e) => {
  whatsapp.style.fill = '#25D366';
  clearTimeout(timerWhatsapp);
  tooltipWhatsapp.classList.remove('hidden');
  
  tooltipWhatsapp.style.left = e.pageX + 10 + 'px';
  tooltipWhatsapp.style.top = e.pageY + 10 + 'px';
});
whatsapp.addEventListener('mouseleave', () => {
  whatsapp.style.fill = '#7529d1ff';
  timerWhatsapp = setTimeout(() => {
    tooltipWhatsapp.classList.add('hidden');
  }, 300); 
});
tooltipWhatsapp.addEventListener('mouseenter', () => {
  clearTimeout(timerWhatsapp);
});
tooltipWhatsapp.addEventListener('mouseleave', () => {
  tooltipWhatsapp.classList.add('hidden');
});

const telegram = document.getElementById('Telegram');
const tooltipTelegram = document.getElementById('tooltipTelegram');
let timerTelegram;

telegram.addEventListener('mouseenter', (e) => {
  telegram.style.fill = '#0088cc';
  clearTimeout(timerTelegram);
  tooltipTelegram.classList.remove('hidden');
  
  tooltipTelegram.style.left = e.pageX + 10 + 'px';
  tooltipTelegram.style.top = e.pageY + 10 + 'px';
});
telegram.addEventListener('mouseleave', () => {
  telegram.style.fill = '#7529d1ff';
  timerTelegram = setTimeout(() => {
    tooltipTelegram.classList.add('hidden');
  }, 300); 
});
tooltipTelegram.addEventListener('mouseenter', () => {
  clearTimeout(timerTelegram);
});
tooltipTelegram.addEventListener('mouseleave', () => {
  tooltipTelegram.classList.add('hidden');
});

const youtube = document.getElementById('Youtube');
const tooltipYoutube = document.getElementById('tooltipYoutube');
let timerYoutube;

youtube.addEventListener('mouseenter', (e) => {
  youtube.style.fill = '#FF0000';
  clearTimeout(timerYoutube);
  tooltipYoutube.classList.remove('hidden');
  
  tooltipYoutube.style.left = e.pageX + 10 + 'px';
  tooltipYoutube.style.top = e.pageY + 10 + 'px';
});
youtube.addEventListener('mouseleave', () => {
  youtube.style.fill = '#7529d1ff';
  timerYoutube = setTimeout(() => {
    tooltipYoutube.classList.add('hidden');
  }, 300); 
});
tooltipYoutube.addEventListener('mouseenter', () => {
  clearTimeout(timerYoutube);
});
tooltipYoutube.addEventListener('mouseleave', () => {
  tooltipYoutube.classList.add('hidden');
});

const facebook = document.getElementById('Facebook');
const tooltipFacebook = document.getElementById('tooltipFacebook');
let timerFacebook;

facebook.addEventListener('mouseenter', (e) => {
  facebook.style.fill = '#1877F2';
  clearTimeout(timerFacebook);
  tooltipFacebook.classList.remove('hidden');
  
  tooltipFacebook.style.left = e.pageX + 10 + 'px';
  tooltipFacebook.style.top = e.pageY + 10 + 'px';
});
facebook.addEventListener('mouseleave', () => {
  facebook.style.fill = '#7529d1ff';
  timerFacebook = setTimeout(() => {
    tooltipFacebook.classList.add('hidden');
  }, 300); 
});
tooltipFacebook.addEventListener('mouseenter', () => {
  clearTimeout(timerFacebook);
});
tooltipFacebook.addEventListener('mouseleave', () => {
  tooltipFacebook.classList.add('hidden');
});

const instagram = document.getElementById('Instagram');
const tooltipInstagram = document.getElementById('tooltipInstagram');
let timerInstagram;

instagram.addEventListener('mouseenter', (e) => {
  instagram.style.fill = '#E1306C';
  clearTimeout(timerInstagram);
  tooltipInstagram.classList.remove('hidden');
  
  tooltipInstagram.style.left = e.pageX + 10 + 'px';
  tooltipInstagram.style.top = e.pageY + 10 + 'px';
});
instagram.addEventListener('mouseleave', () => {
  instagram.style.fill = '#7529d1ff';
  timerInstagram = setTimeout(() => {
    tooltipInstagram.classList.add('hidden');
  }, 300); 
});
tooltipInstagram.addEventListener('mouseenter', () => {
  clearTimeout(timerInstagram);
});
tooltipInstagram.addEventListener('mouseleave', () => {
  tooltipInstagram.classList.add('hidden');
});