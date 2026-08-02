export default function RecipeCard({ recipe, onClick }) {
  return (
    <div className="recipe-card" onClick={onClick}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-image" />
      <p className="recipe-name">{recipe.strMeal}</p>
    </div>
  );
}