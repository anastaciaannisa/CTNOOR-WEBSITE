(() => {
  const track = document.querySelector('.d4-track');
  const dialog = document.querySelector('.d4-dialog');
  const products = [...document.querySelectorAll('.product-card')];
  const colors = ['#f3c078','#dca45f','#ed9b68','#f6d28d','#e6b37a','#f2c482','#f5d69d','#eaa478'];
  const cutouts = {0:'peneram',1:'popia',2:'karipap',6:'rempeyek'};
  const items = products.map((card, i) => {
    const index = Number(card.querySelector('[data-cart-add]').dataset.cartAdd);
    const name = card.querySelector('h3').textContent.trim();
    const price = card.querySelector('.product-price').textContent.trim();
    const description = card.querySelector('.product-copy p').textContent.trim();
    const image = cutouts[index] ? 'assets/scene-' + cutouts[index] + '.webp' : card.querySelector('img').getAttribute('src');
    return {index,name,price,description,image,color:colors[i % colors.length]};
  });
  const add = dialog.querySelector('[data-cart-add]');
  const feedback = dialog.querySelector('.d4-feedback');
  let opener;
  function open(item, button) {
    opener = button;
    dialog.style.setProperty('--tile',item.color);
    dialog.querySelector('img').src = item.image;
    dialog.querySelector('img').alt = item.name;
    dialog.querySelector('h3').textContent = item.name;
    dialog.querySelector('.d4-description').textContent = item.description;
    dialog.querySelector('.d4-detail-price').textContent = item.price;
    add.dataset.cartAdd = item.index;
    feedback.textContent = '';
    dialog.showModal();
    if (typeof window.gtag === 'function') window.gtag('event','select_item',{item_list_name:'Koleksi',items:[{item_id:'ctnoor_'+item.index,item_name:item.name}]});
  }
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'd4-tile';
    card.style.setProperty('--tile',item.color);
    const title = document.createElement('h3'); title.textContent = item.name;
    const img = document.createElement('img'); img.src = item.image; img.alt = ''; img.loading = 'lazy';
    const price = document.createElement('p'); price.className = 'd4-price'; price.textContent = item.price;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'd4-open';
    button.textContent = 'Lihat produk'; button.setAttribute('aria-label','Lihat ' + item.name);
    button.addEventListener('click',() => open(item,button));
    card.append(title,img,price,button); track.append(card);
  });
  const prev = document.querySelector('.d4-prev'), next = document.querySelector('.d4-next');
  function update() {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function move(direction) {
    const width = track.firstElementChild?.getBoundingClientRect().width || 280;
    track.scrollBy({left:direction*(width+18),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  prev.addEventListener('click',() => move(-1)); next.addEventListener('click',() => move(1));
  track.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update);
  dialog.querySelector('.d4-close').addEventListener('click',() => dialog.close());
  dialog.addEventListener('close',() => opener?.focus());
  add.addEventListener('click',() => { feedback.textContent = 'Ditambah ke troli.'; });
  update();
})();
