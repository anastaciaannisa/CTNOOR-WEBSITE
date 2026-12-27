(() => {
  const spotlight = document.querySelector('.spotlight');
  const tabs = [...spotlight.querySelectorAll('.spotlight-tabs button')];
  const image = spotlight.querySelector('.spotlight-image');
  const add = spotlight.querySelector('[data-cart-add]');
  const featured = [
    {index:0, image:'assets/scene-peneram.webp'},
    {index:1, image:'assets/scene-popia.webp'},
    {index:2, image:'assets/scene-karipap.webp'},
    {index:6, image:'assets/scene-rempeyek.webp'}
  ];
  const cards = [...document.querySelectorAll('.product-card')];
  function show(position) {
    const item = featured[position];
    const card = cards.find(c => Number(c.querySelector('[data-cart-add]').dataset.cartAdd) === item.index);
    if (!card) return;
    const name = card.querySelector('h3').textContent.trim();
    image.src = item.image; image.alt = name;
    image.classList.remove('is-changing');
    void image.offsetWidth;
    image.classList.add('is-changing');
    spotlight.querySelector('.spotlight-info h2').textContent = name;
    spotlight.querySelector('.spotlight-info p').textContent = card.querySelector('.product-price').textContent.trim();
    spotlight.querySelector('.spotlight-description').textContent = card.querySelector('.product-copy p').textContent.trim();
    spotlight.querySelector('.spotlight-number').textContent = String(position+1).padStart(2,'0') + ' / 04';
    add.dataset.cartAdd = item.index;
    add.setAttribute('aria-label','Tambah ' + name + ' ke troli');
    tabs.forEach((tab,i) => tab.setAttribute('aria-pressed',String(i === position)));
  }
  tabs.forEach((tab,i) => tab.addEventListener('click',() => show(i)));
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
