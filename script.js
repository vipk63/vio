// الأصناف المختارة
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const selectedItems = document.getElementById('selected-items');

function renderSelectedItems(){
  selectedItems.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} × ${item.quantity}`;
    selectedItems.appendChild(li);
  });
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const existing = cart.find(i => i.name === name);
    if(existing){
      existing.quantity += 1;
    } else {
      cart.push({name, price, quantity: 1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderSelectedItems();
  });
});

// الذهاب إلى صفحة السلة
document.getElementById('go-to-cart').addEventListener('click', () => {
  window.location.href = 'cart.html';
});

renderSelectedItems();
