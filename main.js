function toggleNav(){
  const nav = document.getElementById('site-nav');
  const btn = document.querySelector('.hamburger');
  const isOpen = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

// Simple client-side form validation helper
(function(){
  const form = document.querySelector('form.contact-form');
  if(!form) return;
  form.addEventListener('submit', function(e){
    // Basic guard; HTML5 validation covers most
    const email = form.querySelector('input[type="email"]');
    if(email && !email.value.includes('@')){
      e.preventDefault();
      alert('Please enter a valid email.');
    }
  });
})();
