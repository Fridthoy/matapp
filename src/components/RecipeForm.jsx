import { useState, useRef } from 'react'

function RecipeForm({ recipe, onSave, onCancel }) {
  const [title, setTitle] = useState(recipe?.title || '')
  const [category, setCategory] = useState(recipe?.category || '')
  const [time, setTime] = useState(recipe?.time || '')
  const [servings, setServings] = useState(recipe?.servings || '')
  const [ingredients, setIngredients] = useState(
    recipe?.ingredients?.join('\n') || ''
  )
  const [instructions, setInstructions] = useState(
    recipe?.instructions?.join('\n') || ''
  )
  const [image, setImage] = useState(recipe?.image || '')
  const fileInputRef = useRef(null)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    onSave({
      ...(recipe || {}),
      title: title.trim(),
      category: category.trim(),
      time: time.trim(),
      servings: servings.trim(),
      ingredients: ingredients.split('\n').map(i => i.trim()).filter(Boolean),
      instructions: instructions.split('\n').map(i => i.trim()).filter(Boolean),
      image,
    })
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h2>{recipe ? 'Rediger oppskrift' : 'Ny oppskrift'}</h2>

      <div className="form-group">
        <label htmlFor="title">Tittel</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Hva heter retten?"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Kategori</label>
          <input
            id="category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Middag, Dessert..."
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Tid</label>
          <input
            id="time"
            type="text"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="30 min"
          />
        </div>
        <div className="form-group">
          <label htmlFor="servings">Porsjoner</label>
          <input
            id="servings"
            type="text"
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            placeholder="4"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Bilde</label>
        <div className="image-upload">
          {image && (
            <div className="image-preview">
              <img src={image} alt="Forhåndsvisning" />
              <button type="button" className="remove-image" onClick={() => setImage('')}>
                ✕
              </button>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="ingredients">Ingredienser</label>
        <textarea
          id="ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder={"Skriv en ingrediens per linje, f.eks:\n2 ss olivenolje\n400g spagetti\n4 eggeplommer\n200g guanciale"}
          rows={6}
        />
      </div>

      <div className="form-group">
        <label htmlFor="instructions">Fremgangsmåte</label>
        <textarea
          id="instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder={"Skriv ett steg per linje, f.eks:\nKok pastaen i saltet vann\nStek guanciale til det er sprøtt\nBland eggeplommer med parmesan"}
          rows={6}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Avbryt
        </button>
        <button type="submit" className="btn-primary">
          {recipe ? 'Lagre endringer' : 'Legg til oppskrift'}
        </button>
      </div>
    </form>
  )
}

export default RecipeForm
