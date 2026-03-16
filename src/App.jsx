import { useState, useEffect } from 'react'
import { db, collection, doc, onSnapshot, setDoc, deleteDoc } from './firebase'
import RecipeList from './components/RecipeList'
import RecipeForm from './components/RecipeForm'
import RecipeDetail from './components/RecipeDetail'
import ShoppingList from './components/ShoppingList'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [view, setView] = useState('list')
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [editingRecipe, setEditingRecipe] = useState(null)
  const [shoppingList, setShoppingList] = useState([])

  // Lytt på oppskrifter i sanntid
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'recipes'), (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id }))
      data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      setRecipes(data)

      // Oppdater valgt oppskrift hvis den er endret
      if (selectedRecipe) {
        const updated = data.find(r => r.id === selectedRecipe.id)
        if (updated) setSelectedRecipe(updated)
      }
    })
    return unsub
  }, [])

  // Lytt på handleliste i sanntid
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'shoppingList'), (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id }))
      data.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
      setShoppingList(data)
    })
    return unsub
  }, [])

  const addRecipe = async (recipe) => {
    const id = Date.now().toString()
    await setDoc(doc(db, 'recipes', id), {
      ...recipe,
      createdAt: Date.now(),
    })
    setView('list')
  }

  const updateRecipe = async (updated) => {
    const { id, ...data } = updated
    await setDoc(doc(db, 'recipes', id), data, { merge: true })
    setEditingRecipe(null)
    setView('detail')
  }

  const deleteRecipe = async (id) => {
    await deleteDoc(doc(db, 'recipes', id))
    setSelectedRecipe(null)
    setView('list')
  }

  const addToShoppingList = async (ingredients) => {
    for (const text of ingredients) {
      const id = Date.now().toString() + Math.random().toString(36).slice(2)
      await setDoc(doc(db, 'shoppingList', id), {
        text,
        checked: false,
        createdAt: Date.now(),
      })
    }
  }

  const toggleShoppingItem = async (id) => {
    const item = shoppingList.find(i => i.id === id)
    if (item) {
      const { id: _, ...data } = item
      await setDoc(doc(db, 'shoppingList', id), { ...data, checked: !item.checked })
    }
  }

  const removeShoppingItem = async (id) => {
    await deleteDoc(doc(db, 'shoppingList', id))
  }

  const clearShoppingList = async () => {
    for (const item of shoppingList) {
      await deleteDoc(doc(db, 'shoppingList', item.id))
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1 onClick={() => { setView('list'); setSelectedRecipe(null); setEditingRecipe(null) }}>
          Mine Oppskrifter
        </h1>
        <nav>
          <button
            className={view === 'list' && !selectedRecipe ? 'active' : ''}
            onClick={() => { setView('list'); setSelectedRecipe(null); setEditingRecipe(null) }}
          >
            Oppskrifter
          </button>
          <button
            className={view === 'shopping' ? 'active' : ''}
            onClick={() => setView('shopping')}
          >
            Handleliste {shoppingList.length > 0 && <span className="badge">{shoppingList.length}</span>}
          </button>
          <button
            className="btn-add"
            onClick={() => { setView('form'); setEditingRecipe(null) }}
          >
            + Ny oppskrift
          </button>
        </nav>
      </header>

      <main className="main">
        {view === 'list' && (
          <RecipeList
            recipes={recipes}
            onSelect={(recipe) => { setSelectedRecipe(recipe); setView('detail') }}
          />
        )}

        {view === 'detail' && selectedRecipe && (
          <RecipeDetail
            recipe={selectedRecipe}
            onEdit={(recipe) => { setEditingRecipe(recipe); setView('form') }}
            onDelete={deleteRecipe}
            onAddToShoppingList={addToShoppingList}
            onBack={() => { setSelectedRecipe(null); setView('list') }}
          />
        )}

        {view === 'form' && (
          <RecipeForm
            recipe={editingRecipe}
            onSave={editingRecipe ? updateRecipe : addRecipe}
            onCancel={() => {
              setEditingRecipe(null)
              setView(selectedRecipe ? 'detail' : 'list')
            }}
          />
        )}

        {view === 'shopping' && (
          <ShoppingList
            items={shoppingList}
            onToggle={toggleShoppingItem}
            onRemove={removeShoppingItem}
            onClear={clearShoppingList}
          />
        )}
      </main>
    </div>
  )
}

export default App
