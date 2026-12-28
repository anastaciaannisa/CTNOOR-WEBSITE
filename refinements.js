(() => {
  const badge = document.querySelector('#cart-count');
  const total = document.querySelector('#cart-total');
  const float = document.querySelector('.floating-cart');
  function updateCart() {
    float.querySelector('.float-count').textContent = badge.textContent;
    float.querySelector('small').textContent = total.textContent.replace('Jumlah produk: ','');
    float.setAttribute('aria-label','Lihat troli, ' + badge.textContent + ' item, ' + total.textContent);
  }
  const observer = new MutationObserver(updateCart);
  observer.observe(badge,{childList:true,subtree:true,characterData:true});
  observer.observe(total,{childList:true,subtree:true,characterData:true});
  updateCart();
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
      });
    },{threshold:.08});
    document.querySelectorAll('.steps .card, .product-card, .review-form, .faq-list details').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal-ready'); reveal.observe(el); }
    });
  }
})();
