const recipeDiv = document.getElementById("recipes");
let allRecipes = [];

const data = {
  "indian": {
    "title": "Indian Cuisine",
    "recipes": [
      {
        "name": "Biryani",
        "description": "A fragrant rice dish cooked with spices.",
        "ingredients": ["Rice", "Meat", "Spices", "Mint"],
        "steps": [
          "Marinate meat",
          "Layer rice and meat",
          "Cook on low heat"
        ],
        "link": "https://wallpaperaccess.com/full/8734265.jpg"
      }
    ]
  },
  "chinese": {
    "title": "Chinese Cuisine",
    "recipes": [
      {
        "name": "Kung Pao Chicken",
        "description": "Spicy stir-fried chicken with peanuts.",
        "ingredients": ["Chicken", "Peanuts", "Chili", "Soy Sauce"],
        "steps": [
          "Marinate chicken",
          "Stir-fry chicken",
          "Add vegetables and peanuts",
          "Serve hot"
        ],
        "link":"https://th.bing.com/th/id/OIP.BrQPY9OW8pXAQ3JPVtbdJQHaJQ?w=208&h=260&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
      }
    ]
  },
  "italian": {
    "title": "Italian Cuisine",
    "recipes": [
      {
        "name": "Pizza Margherita",
        "description": "Classic pizza with mozzarella and basil.",
        "ingredients": ["Dough", "Tomato Sauce", "Mozzarella", "Basil"],
        "steps": [
          "Prepare dough",
          "Add sauce and cheese",
          "Bake",
          "Add basil"
        ],
        "link":"https://th.bing.com/th/id/OIP.86Y1g1N1ds1WeREt8NLxEAHaFp?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
      }
    ]
  }
};

// Load recipes from recipe.json on page load
async function loadRecipesFromJSON() {
  try {
    const response = await fetch('recipe.json');
    allRecipes = await response.json();
  } catch (error) {
    console.error('Error loading recipe.json:', error);
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadRecipesFromJSON);

document.querySelectorAll(".category").forEach(category => {
    category.addEventListener("click", () => {
        const selected = category.dataset.category;
        loadRecipes(selected);
    });
});

function loadRecipes(category) {
    const cuisine = data[category];
    recipeDiv.innerHTML = getRecipeTemplate(cuisine);}
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});
const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", () => {
    const value = searchBox.value.toLowerCase();
    
    if (value.trim() === "") {
        recipeDiv.innerHTML = "";
        return;
    }
    
    // Filter recipes from allRecipes based on search term
    const filteredRecipes = allRecipes.filter(recipe => 
        recipe.name.toLowerCase().includes(value) ||
        recipe.ingredients.some(ingredient => 
            ingredient.name.toLowerCase().includes(value)
        )
    );
    
    // Display filtered recipes
    displaySearchResults(filteredRecipes);
});

/* Click Ripple */
function displaySearchResults(recipes) {
    if (recipes.length === 0) {
        recipeDiv.innerHTML = "<p>No recipes found.</p>";
        return;
    }
    
    recipeDiv.innerHTML = recipes.map(getRecipeSearchTemplate).join("");
}

/* Click Ripple */
document.addEventListener("click", e => {
    const ripple = document.createElement("span");
    ripple.style.left = e.pageX + "px";
    ripple.style.top = e.pageY + "px";
    ripple.style.position = "absolute";
    ripple.style.width = ripple.style.height = "20px";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255,77,77,0.3)";
    ripple.style.pointerEvents = "none";
    ripple.style.animation = "ripple 0.6s ease-out";
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});
function getFoodImage(foodName) {
  return `https://source.unsplash.com/600x400/?${encodeURIComponent(foodName)}`;
}



