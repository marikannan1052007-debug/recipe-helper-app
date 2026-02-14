

function getRecipeTemplate(cuisine) {
    return `
        <div class="recipe-container">
            ${cuisine.recipes.map(recipe => `
                <div class="recipe-details">
                 <h1>${cuisine.title}</h1>
                <h2>${recipe.name}</h2>
                <p>${recipe.description}</p>
                <strong>Ingredients:</strong>
                <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
                <strong>Steps:</strong>
                <ol>${recipe.steps.map(s => `<li>${s}</li>`).join("")}</ol>
                <hr>
                </div>
                <div class="recipe-image-container">                
                <img class="recipe-image" src="${recipe.link}" alt="${recipe.name}">
                </div>
                
            `).join("")}
        </div>
    `;
}
