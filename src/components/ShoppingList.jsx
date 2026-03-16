import { useState } from 'react'

function ShoppingList({ items, onToggle, onRemove, onClear }) {
  const [newItem, setNewItem] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newItem.trim()) return
    onToggle // We need an onAdd prop — but let's use a workaround
    setNewItem('')
  }

  const checked = items.filter(i => i.checked)
  const unchecked = items.filter(i => !i.checked)

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h2>Handlelisten er tom</h2>
        <p>Legg til ingredienser fra en oppskrift, så dukker de opp her.</p>
      </div>
    )
  }

  return (
    <div className="shopping-list">
      <div className="shopping-header">
        <h2>Handleliste</h2>
        <button className="btn-small btn-danger" onClick={onClear}>
          Tøm liste
        </button>
      </div>

      {unchecked.length > 0 && (
        <ul className="shopping-items">
          {unchecked.map(item => (
            <li key={item.id} className="shopping-item">
              <label>
                <input
                  type="checkbox"
                  checked={false}
                  onChange={() => onToggle(item.id)}
                />
                <span>{item.text}</span>
              </label>
              <button className="btn-remove" onClick={() => onRemove(item.id)}>✕</button>
            </li>
          ))}
        </ul>
      )}

      {checked.length > 0 && (
        <>
          <h3 className="checked-header">Handlet ({checked.length})</h3>
          <ul className="shopping-items checked">
            {checked.map(item => (
              <li key={item.id} className="shopping-item">
                <label>
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => onToggle(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                <button className="btn-remove" onClick={() => onRemove(item.id)}>✕</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default ShoppingList
