const recipes = {
  spaghetti: {
    title: "🍝 Spaghetti Bolognese",
    steps: `
      <p>1. Boil spaghetti until tender.</p>
      <p>2. Cook minced meat with onions, garlic, and tomato sauce.</p>
      <p>3. Mix with spaghetti and serve hot with cheese.</p>
      <iframe 
        src="https://www.youtube.com/embed/I47pr0bCijk?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  pancakes: {
    title: "🥞 Fluffy Pancakes",
    steps: `
      <p>1. Mix flour, eggs, milk, and sugar.</p>
      <p>2. Pour onto a hot pan and cook both sides.</p>
      <p>3. Serve with butter and honey.</p>
      <iframe 
        src="https://www.youtube.com/embed/NCMKedZvnyI?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  paneer: {
    title: "🍛 Paneer Butter Masala",
    steps: `
      <p>1. Fry paneer cubes lightly.</p>
      <p>2. Prepare tomato gravy with butter, cream, and spices.</p>
      <p>3. Add paneer and simmer for 10 minutes.</p>
      <iframe 
        src="https://www.youtube.com/embed/2zSCTYPazFw?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  burger: {
    title: "🍔 Cheese Burger",
    steps: `
      <p>1. Grill the patty till cooked.</p>
      <p>2. Toast the bun and add cheese, lettuce, tomato, and patty.</p>
      <p>3. Add sauces and serve hot.</p>
      <iframe 
        src="https://www.youtube.com/embed/_q5GKCNZcHI?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  pizza: {
    title: "🍕 Supreme Pizza",
    steps: `
      <p>1. Prepare pizza dough and spread tomato sauce.</p>
      <p>2. Add cheese and toppings.</p>
      <p>3. Bake at 220°C for 15 minutes.</p>
      <iframe 
        src="https://www.youtube.com/embed/Ldj_0kywGjM?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  biryani: {
    title: "🍗 Chicken Biryani",
    steps: `
      <p>1. Marinate chicken with yogurt and spices.</p>
      <p>2. Cook rice halfway and layer with chicken.</p>
      <p>3. Cook on low flame for 30 minutes.</p>
      <iframe 
        src="https://www.youtube.com/embed/-WKevePVB-I?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  salad: {
    title: "🥗 Greek Salad",
    steps: `
      <p>1. Chop cucumber, tomatoes, and onion.</p>
      <p>2. Add feta cheese and olives.</p>
      <p>3. Mix with olive oil and vinegar dressing.</p>
      <iframe 
        src="https://www.youtube.com/embed/T6-sIofa_4E?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  noodles: {
    title: "🍜 Veg Hakka Noodles",
    steps: `
      <p>1. Boil noodles and toss with oil.</p>
      <p>2. Stir-fry vegetables and add sauces.</p>
      <p>3. Mix everything and cook for 2 minutes.</p>
      <iframe 
        src="https://www.youtube.com/embed/27oHn30Az4E?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  sandwich: {
    title: "🥪 Club Sandwich",
    steps: `
      <p>1. Toast the bread slices.</p>
      <p>2. Add veggies, cheese, and mayo.</p>
      <p>3. Stack and serve with fries.</p>
      <iframe 
        src="https://www.youtube.com/embed/MMvP353__NU?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  },
  icecream: {
    title: "🍫 Chocolate Ice Cream",
    steps: `
      <p>1. Mix milk, cocoa, and sugar.</p>
      <p>2. Add whipped cream and freeze 5 hours.</p>
      <p>3. Scoop and serve cold.</p>
      <iframe 
        src="https://www.youtube.com/embed/DuDbvnM2KCE?autoplay=0&modestbranding=1&rel=0"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `
  }
};

// Modal Functions
function openRecipe(dish) {
  const recipe = recipes[dish];
  document.getElementById("recipeDetails").innerHTML = `
    <h2>${recipe.title}</h2>
    ${recipe.steps}
  `;
  document.getElementById("recipeModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("recipeModal").style.display = "none";
  document.getElementById("recipeDetails").innerHTML = "";
}
