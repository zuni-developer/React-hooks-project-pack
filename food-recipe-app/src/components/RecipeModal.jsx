export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  // TheMealDB stores ingredients as strIngredient1..20 and strMeasure1..20
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${measure} ${ingredient}`.trim());
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="modal-image" />
        <h2>{recipe.strMeal}</h2>
        <p className="modal-category">
          {recipe.strCategory} · {recipe.strArea}
        </p>

        <h3>Ingredients</h3>
        <ul className="ingredients-list">
          {ingredients.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h3>Instructions</h3>
        <p className="instructions">{recipe.strInstructions}</p>
      </div>
    </div>
  );
}