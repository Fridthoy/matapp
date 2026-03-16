function RecipeDetail({ recipe, onEdit, onDelete, onAddToShoppingList, onBack }) {
  const handleDelete = () => {
    if (window.confirm(`Er du sikker på at du vil slette «${recipe.title}»?`)) {
      onDelete(recipe.id)
    }
  }

  return (
    <div className="recipe-detail">
      <button className="btn-back" onClick={onBack}>
        ← Tilbake
      </button>

      {recipe.image && (
        <div className="detail-image">
          <img src={recipe.image} alt={recipe.title} />
        </div>
      )}

      <div className="detail-header">
        <h2>{recipe.title}</h2>
        <div className="detail-meta">
          {recipe.category && <span className="category-tag">{recipe.category}</span>}
          {recipe.time && <span className="time-tag">⏱ {recipe.time}</span>}
          {recipe.servings && <span className="servings-tag">🍽 {recipe.servings} porsjoner</span>}
        </div>
      </div>

      {recipe.ingredients?.length > 0 && (
        <div className="detail-section">
          <div className="section-header">
            <h3>Ingredienser</h3>
            <button
              className="btn-small"
              onClick={() => onAddToShoppingList(recipe.ingredients)}
            >
              + Legg til handleliste
            </button>
          </div>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
      )}

      {recipe.instructions?.length > 0 && (
        <div className="detail-section">
          <h3>Fremgangsmåte</h3>
          <ol className="instruction-list">
            {recipe.instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="detail-actions">
        <button className="btn-secondary" onClick={() => onEdit(recipe)}>
          Rediger
        </button>
        <button className="btn-danger" onClick={handleDelete}>
          Slett
        </button>
      </div>
    </div>
  )
}

export default RecipeDetail
