const products = document.querySelectorAll(".card-body");

function calculateTotal() {
  let total = 0;
  products.forEach((product) => {
    const price = parseFloat(product.querySelector(".unit-price").innerText);
    const quantity = parseInt(product.querySelector(".quantity").innerText);
    total += price * quantity;
  });
  document.querySelector(".total").innerText = total + " $";
}

products.forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantitySpan = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");

  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.innerText);
    quantity++;
    quantitySpan.innerText = quantity;
    calculateTotal();
  });

  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.innerText);
    if (quantity > 0) {
      quantity--;
      quantitySpan.innerText = quantity;
      calculateTotal();
    }
  });

  deleteBtn.addEventListener("click", () => {
    product.parentElement.parentElement.remove();
    calculateTotal();
  });

  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");
  });
});

window.addEventListener("load", calculateTotal);