fetch("http://127.0.0.1:5000/products")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("product-list");

    data.products.forEach(product => {
      container.innerHTML += `
        <div class="card">
          <h3>${product.name}</h3>
          <p>Price: ₹${product.price}</p>
          <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
            Add to Cart
          </button>
        </div>
      `;
    });
  });

function addToCart(id, name, price) {
  alert(name + " added to cart!");
}