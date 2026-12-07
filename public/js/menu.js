// Price shown on a product updates when its optional extra is ticked
document.querySelectorAll('.product').forEach((p) => {
  const add = p.querySelector('[data-add]');
  const pv = p.querySelector('.pv');
  if (add && pv) {
    const extra = Number(add.dataset.add) || 0;
    add.addEventListener('change', () => { pv.textContent = Number(p.dataset.price) + (add.checked ? extra : 0); });
  }
});