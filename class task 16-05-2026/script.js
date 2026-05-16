 const products = [
   {
    id: 1,
    name: "Laptop",
    price: "Rs 50,000",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",

    brand: "Dell",
    madeIn: "China",
    condition: "Used",
    usedTime: "1 Year",
    battery: "6 Hours",
    warranty: "3 Months",
    lifeSpan: "5 Years",
    color: "Silver",

    description: "High performance laptop for office and gaming."
  },

  {
    id: 2,
    name: "Mobile",
    price: "Rs 30,000",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",

    brand: "Samsung",
    madeIn: "Vietnam",
    condition: "New",
    usedTime: "0 Month",
    battery: "10 Hours",
    warranty: "1 Year",
    lifeSpan: "6 Years",
    color: "Black",

    description: "Latest smartphone with amazing camera."
  },

  {
    id: 3,
    name: "Watch",
    price: "Rs 10,000",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",

    brand: "Rolex",
    madeIn: "Switzerland",
    condition: "Used",
    usedTime: "6 Months",
    battery: "2 Years",
    warranty: "6 Months",
    lifeSpan: "10 Years",
    color: "Gold",

    description: "Premium smart watch."
  },

  {
    id: 4,
    name: "Headphones",
    price: "Rs 5,000",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",

    brand: "Sony",
    madeIn: "Japan",
    condition: "New",
    usedTime: "0 Month",
    battery: "20 Hours",
    warranty: "1 Year",
    lifeSpan: "4 Years",
    color: "White",

    description: "Wireless headphones with deep bass."
  }
];

const productsDiv = document.getElementById("products");

products.map((item) => {

  productsDiv.innerHTML += `

    <div class="card" onclick="showDetail(${item.id})">

      <img src="${item.image}">

      <h2>${item.name}</h2>

      <p class="price">${item.price}</p>

    </div>

  `;
});

function showDetail(id){

  const selectedProduct = products.find(
    (item) => item.id === id
  );

  localStorage.setItem(
    "product",
    JSON.stringify(selectedProduct)
  );

  window.location.href = "details.html";
}