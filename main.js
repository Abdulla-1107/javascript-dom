let Dataproduct = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    price: 201,
    image: "https://cdn.dummyjson.com/recipe-images/34.webp",
  },
   {
    id: 2,
    name: "Classic Margherita Pizza",
    price: 201,
    image: "https://cdn.dummyjson.com/recipe-images/16.webp",
  },
  {
    id: 3,
    name: "Classic Margherita Pizza",
    price: 201,
    image: "https://cdn.dummyjson.com/recipe-images/40.webp",
  },
   {
    id: 4,
    name: "Classic Margherita Pizza",
    price: 201,
    image: "https://cdn.dummyjson.com/recipe-images/35.webp",
  },
  {
    id: 5,
    name: "Classic Margherita Pizza",
    price: 201,
    image: "https://cdn.dummyjson.com/recipe-images/20.webp",
  },
];

const container = document.getElementById("container");

function getData (data){
  container.innerHTML = "";
  data.forEach((e) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
          <img src="${e.image}" alt="">
      <p>Name ${e.name}</p>
      <i>Price ${e.price}</i>
      <button onclick="Delete(${e.id})">Delete</button>
    `
    container.appendChild(card);
  });
};


getData(Dataproduct);

function Delete(id) {
  const fillterData = Dataproduct.filter((i) => i.id != id);
  console.log(fillterData);
  getData(fillterData);
};