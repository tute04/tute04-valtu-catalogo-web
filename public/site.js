document.querySelectorAll('.state-view').forEach(view => {
  const group = view.querySelector('.state-buttons');
  if (!group) return;
  const controls = view.querySelectorAll('button[data-state]');
  const images = view.querySelectorAll('[data-state-image]');
  controls.forEach(button => button.addEventListener('click', () => {
    view.dataset.view = button.dataset.state;
    controls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    images.forEach(image => image.setAttribute('aria-hidden', String(image.dataset.stateImage !== button.dataset.state)));
  }));
  group.hidden = false;
});

const copyMessage = document.querySelector('#copy-message');
if (copyMessage) {
  const message = document.querySelector('#inquiry-message');
  const status = document.querySelector('#copy-status');
  copyMessage.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      message.hidden = true;
      status.textContent = 'Mensaje copiado.';
    } catch {
      message.hidden = false;
      message.focus();
      message.select();
      status.textContent = 'Mensaje seleccionado. Copialo con el teclado o el menú del dispositivo.';
    }
  });
  copyMessage.hidden = false;
}


const openProduct = document.querySelector('[data-product]');
if(openProduct){
 const rawSource=new URLSearchParams(location.search).get('utm_source');
 const source=['instagram','tiktok','facebook','whatsapp'].includes(rawSource)?rawSource:'direct';
 const track=(event, product = openProduct.dataset.product)=>(window.dataLayer??=[]).push({event,product,source});
 track('valtu_view_product');
 document.querySelector('#open-whatsapp')?.addEventListener('click',()=>track('valtu_click_whatsapp'));
 document.querySelector('#open-dm')?.addEventListener('click',()=>track('valtu_click_instagram'));
 document.querySelectorAll('[data-wa-product]').forEach(link => {
   link.addEventListener('click', () => track('valtu_click_whatsapp', link.dataset.waProduct));
 });
}
