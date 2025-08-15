// Swiper Carrossel
if (typeof Swiper !== 'undefined') {
  new Swiper('.swiper', {
    loop: true,
    pagination: { el: '.swiper-pagination' },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
  });
}

// Navegação suave
window.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      if(document.querySelector(this.getAttribute('href'))){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// Formulário AJAX + Toast
window.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('contatoForm');
  if(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Solicitação enviada com sucesso!');
      form.reset();
    });
  }
});
