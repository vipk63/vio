let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartItems = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout');

const customerNameInput = document.getElementById('customer-name');
const deliveryTypeSelect = document.getElementById('delivery-type');

function renderCart(){
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement('li');
    li.textContent = `${item.name} × ${item.quantity} = ${item.price*item.quantity} ريال`;
    cartItems.appendChild(li);
  });
  totalPriceEl.textContent = `المجموع: ${total} ريال`;
}

checkoutBtn.addEventListener('click', () => {
  const customerName = customerNameInput.value.trim();
  const deliveryType = deliveryTypeSelect.value;
  if(cart.length === 0){
    alert('السلة فارغة!');
    return;
  }
  if(customerName === ''){
    alert('يرجى إدخال اسمك!');
    return;
  }

  let message = `مرحباً، أريد الطلب:\n`;
  cart.forEach(item => {
    message += `- ${item.name} × ${item.quantity} = ${item.price*item.quantity} ريال\n`;
  });
  message += `المجموع: ${cart.reduce((a,b)=>a+b.price*b.quantity,0)} ريال\n`;
  message += `الاسم: ${customerName}\n`;
  message += `طريقة الاستلام: ${deliveryType}`;

  const url = `https://wa.me/message/A22ZJQQTMTC4F1?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');

  // مسح السلة بعد الإرسال
  localStorage.removeItem('cart');
});
renderCart();
