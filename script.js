// LOGIN

function login(){

  document.getElementById("loginContainer").style.display = "none";

  document.getElementById("mainWebsite").style.display = "block";
}


// DARK MODE

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});


// TODO APP

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task,index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${task}
      <button onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

function addTask(){

  const taskInput = document.getElementById("taskInput");

  if(taskInput.value.trim() === "") return;

  tasks.push(taskInput.value);

  saveTasks();

  renderTasks();

  taskInput.value = "";
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  renderTasks();
}

renderTasks();


// PRODUCTS

const products = [

  {
    name:"Laptop",
    category:"electronics",
    price:900,
    image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },

  {
    name:"Mobile",
    category:"electronics",
    price:700,
    image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },

  {
    name:"Keyboard",
    category:"electronics",
    price:120,
    image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
  },

  {
    name:"Monitor",
    category:"electronics",
    price:400,
    image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=500"
  },

  {
    name:"Headphones",
    category:"electronics",
    price:90,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },

  {
    name:"T-Shirt",
    category:"fashion",
    price:30,
    image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },

  {
    name:"Shoes",
    category:"fashion",
    price:80,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },

  {
    name:"Jacket",
    category:"fashion",
    price:120,
    image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=500"
  },

  {
    name:"Jeans",
    category:"fashion",
    price:60,
    image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
  },

  {
    name:"Football",
    category:"sports",
    price:40,
    image:"https://images.unsplash.com/photo-1508098682722-e99c643e7485?w=500"
  },

  {
    name:"Cricket Bat",
    category:"sports",
    price:100,
    image:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500"
  },

  {
    name:"Tennis Racket",
    category:"sports",
    price:180,
    image:"https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500"
  }

];

const productContainer = document.getElementById("productContainer");

const categoryFilter = document.getElementById("categoryFilter");

const sortOption = document.getElementById("sortOption");

const searchInput = document.getElementById("searchInput");

let cartCount = 0;

function displayProducts(items){

  productContainer.innerHTML = "";

  items.forEach(product => {

    const card = document.createElement("div");

    card.classList.add("product-card");

    card.innerHTML = `

      <img src="${product.image}" class="product-image">

      <h3>${product.name}</h3>

      <p>Category: ${product.category}</p>

      <p>Price: $${product.price}</p>

      <button class="add-cart-btn" onclick="addToCart()">
        Add To Cart
      </button>
    `;

    productContainer.appendChild(card);
  });
}

function addToCart(){

  cartCount++;

  document.getElementById("cartCount").innerText = cartCount;
}

function filterSortSearch(){

  let filtered = [...products];

  // SEARCH

  const searchValue = searchInput.value.toLowerCase();

  filtered = filtered.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );

  // CATEGORY FILTER

  const category = categoryFilter.value;

  if(category !== "all"){

    filtered = filtered.filter(
      product => product.category === category
    );
  }

  // SORT

  const sort = sortOption.value;

  if(sort === "low-high"){

    filtered.sort((a,b) => a.price - b.price);
  }

  if(sort === "high-low"){

    filtered.sort((a,b) => b.price - a.price);
  }

  displayProducts(filtered);
}

searchInput.addEventListener("keyup", filterSortSearch);

categoryFilter.addEventListener("change", filterSortSearch);

sortOption.addEventListener("change", filterSortSearch);

displayProducts(products);