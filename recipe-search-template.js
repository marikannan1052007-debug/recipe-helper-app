function getRecipeSearchTemplate(recipe) {
    return `
        <div class="recipe-item">
            <h2>${recipe.name}</h2>
            <img src="${recipe.imageURL}" alt="${recipe.name}" style="max-width: 100%; height: auto;">
            <strong>Ingredients:</strong>
            <ul>
                ${recipe.ingredients.map(ing => `<li>${ing.quantity} ${ing.name}</li>`).join("")}
            </ul>
            <strong>Steps:</strong>
            <ol>
                ${recipe.steps.map(step => `<li>${step}</li>`).join("")}
            </ol>
            <a href="${recipe.originalURL}" target="_blank">View Original Recipe</a>
            <hr>
        </div>
    `;
}
