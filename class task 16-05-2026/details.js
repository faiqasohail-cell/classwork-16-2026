const product = JSON.parse(
  localStorage.getItem("product")
);

const detailDiv = document.getElementById("detail");

detailDiv.innerHTML = `

  <img src="${product.image}">

  <h1>${product.name}</h1>

  <h2 class="price">${product.price}</h2>

  <p><b>Brand:</b> ${product.brand}</p>

  <p><b>Made In:</b> ${product.madeIn}</p>

  <p><b>Condition:</b> ${product.condition}</p>

  <p><b>Used Time:</b> ${product.usedTime}</p>

  <p><b>Battery:</b> ${product.battery}</p>

  <p><b>Warranty:</b> ${product.warranty}</p>

  <p><b>Life Span:</b> ${product.lifeSpan}</p>

  <p><b>Color:</b> ${product.color}</p>

  <p><b>Description:</b> ${product.description}</p>

`;