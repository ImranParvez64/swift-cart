let cart = [];
const loadCategory = () => {
  fetch("https://fakestoreapi.com/products/categories")
    .then((res) => res.json())
    .then((data) => {
      displayCat(data);
    });
};

const loadProducts = () => {
  manageSpinner(true);
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const allBtn = document.getElementById("product-cat-all");
      allBtn.classList.add("active");
      displayProducts(data);
    });
};

const loadCatProducts = (category) => {
  manageSpinner(true);
  const url = `https://fakestoreapi.com/products/category/${category}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`product-cat-${category}`);
      clickBtn.classList.add("active");
      displayProducts(data);
    });
};

const loadProductDetails = async (id) => {
  const url = `https://fakestoreapi.com/products/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayProductsDetails(details);
};
const addToCart = async(id) => {
  const url = `https://fakestoreapi.com/products/${id}`;
  const res = await fetch(url);
  const product = await res.json();
  
  const existProduct = cart.find((item) => item.id === id);
  if(existProduct){ 
    existProduct.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }
  updateCartNumber();
  displayCart();
};


const removeActive = () => {
  const lessionButtons = document.querySelectorAll(".cat-btn");
  lessionButtons.forEach((btn) => btn.classList.remove("active"));
};

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("products-container").classList.add("hidden");
  } else {
    document.getElementById("products-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const displayCat = (categories) => {
  const categoryContainer = document.getElementById("category-container");
  categoryContainer.innerHTML = "";

  const allDiv = document.createElement("div");
  allDiv.innerHTML = `
    <div onclick="loadProducts()" 
    id="product-cat-all"F
    class="mt-6 cat-btn cursor-pointer hover:bg-blue-500 hover:text-white capitalize border px-3 py-1 text-md rounded-full border-gray-500 font-semibold text-gray-700">
      All
    </div>
  `;
  categoryContainer.append(allDiv);

  categories.forEach((element) => {
    const div = document.createElement("div");
    div.innerHTML = `
    <div onclick="loadCatProducts(&quot;${element}&quot;)" id="product-cat-${element}"
    class="mt-6 cursor-pointer cat-btn hover:bg-blue-500 hover:text-white capitalize border px-3 py-1 text-md rounded-full border-gray-500 font-semibold text-gray-700">
      ${element}
    </div>
    `;
    categoryContainer.append(div);
  });
};

const displayProducts = (products) => {
  const productsContainer = document.getElementById("products-container");
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.innerHTML = `
      <div class="rounded-xl shadow-md">
        <div class="bg-gray-200 h-[250px] flex items-center justify-center p-10 rounded-t-xl">
          <img class="w-full max-h-full object-contain" src="${product.image}" />
        </div>
        <div class="p-4 space-y-3">
          <div class="flex justify-between items-center">
            <p class="capitalize bg-[#E0E7FF] text-xs py-1 rounded-full px-3 font-semibold text-blue-600">
              ${product.category}
            </p>
            <div class="text-gray-600">
               <i class="fa-solid fa-star text-yellow-500"></i> ${product.rating.rate} (${product.rating.count})
            </div>
          </div>
          <h2 class="text-xl line-clamp-1 font-medium mt-4">
            ${product.title}
          </h2>
          <h2 class="text-2xl font-semibold mb-8">
            $${product.price}
          </h2>
            <div class="flex justify-between items-center ">
        <button onclick="loadProductDetails(${product.id})" class="btn btn-white w-[48%]"><i class="fa-regular fa-eye"></i>Details</button>
        <button onclick="addToCart(${product.id})" class="btn btn-primary w-[48%]"><i class="fa-solid fa-cart-shopping"></i>Add</button>
       </div>
        </div>
      </div>
    `;
    productsContainer.append(productCard);
  });
  manageSpinner(false);
};

const displayProductsDetails = (product) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
    <div>
      <p class="capitalize bg-[#E0E7FF] text-xs py-1 rounded-full px-3 font-semibold text-blue-600 inline-block">${product.category}</p>
     <div class="px-2 py-3">
      <h1 class="text-xl font-semibold">${product.title}</h1>
      <p class="text-md text-gray-600 first-letter:capitalize mt-3">${product.description}</p>
      <p class="text-xl font-bold text-gray-600 mt-4">Price: $${product.price}</p>
     </div>
    </div>
  `;

  document.getElementById("my_modal_5").showModal();
};

loadCategory();
loadProducts();
