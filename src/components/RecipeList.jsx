import { useState } from 'react'

function RecipeList({ recipes, onSelect }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('alle')

  const categories = ['alle', ...new Set(recipes.map(r => r.category).filter(Boolean))]

  const filtered = recipes.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = filter === 'alle' || r.category === filter
    return matchesSearch && matchesCategory
  })

  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🍽️</div>
        <h2>Ingen oppskrifter ennå</h2>
        <p>Trykk på «+ Ny oppskrift» for å legge til din første rett!</p>
      </div>
    )
  }

  return (
    <div className="recipe-list">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Hva har du lyst på i dag?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {categories.length > 1 && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="recipe-grid">
        {filtered.map(recipe => (
          <div key={recipe.id} className="recipe-card" onClick={() => onSelect(recipe)}>
            <div className="recipe-card-image">
              {recipe.image ? (
                <img src={recipe.image} alt={recipe.title} />
              ) : (
                <div className="placeholder-image">🍳</div>
              )}
            </div>
            <div className="recipe-card-info">
              <h3>{recipe.title}</h3>
              <div>
                {recipe.category && <span className="category-tag">{recipe.category}</span>}
                {recipe.time && <span className="time-tag">⏱ {recipe.time}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-results">Ingen oppskrifter funnet for «{search}»</p>
      )}
    </div>
  )
}

export default RecipeList
