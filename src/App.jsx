import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

function Navbar() {
  return (
    <nav style={{ background: '#fff', padding: '16px 0', borderBottom: '1px solid #e5e5e5', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: '#00aaff', fontSize: '28px', fontWeight: 'bold' }}>COCKTAIL APP</div>
        <div style={{ display: 'flex', gap: '40px' }}>
          <Link to="/" style={{ color: '#333', textDecoration: 'none', fontSize: '18px' }}>Home</Link>
          <Link to="/about" style={{ color: '#333', textDecoration: 'none', fontSize: '18px' }}>About</Link>
          <Link to="/cocktails" style={{ color: '#333', textDecoration: 'none', fontSize: '18px' }}>Products</Link>
        </div>
      </div>
    </nav>
  )
}

function Home() {
  return (
    <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa', minHeight: 'calc(100vh - 80px)', textAlign: 'center' }}>
      <div>
        <h1 style={{ 
          fontFamily: "'Great Vibes', cursive", 
          fontSize: '5.8rem', 
          color: '#111', 
          marginBottom: '40px',
          lineHeight: '1.05'
        }}>
          It's time for some Cocktails
        </h1>
        <Link to="/cocktails">
          <button style={{
            background: '#00aaff',
            color: 'white',
            border: 'none',
            padding: '16px 48px',
            fontSize: '22px',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,170,255,0.3)'
          }}>
            View Cocktails
          </button>
        </Link>
      </div>
    </main>
  )
}

function Cocktails() {
  const [search, setSearch] = useState('')
  const [drinks, setDrinks] = useState([])
  const navigate = useNavigate()

  const searchDrinks = async () => {
    if (!search) return
    const res = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`)
    setDrinks(res.data.drinks || [])
  }

  return (
    <div style={{ padding: '40px 20px', background: '#f8f9fa', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '700px', margin: '30px auto', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Margarita, Mojito, Vodka..." 
          value={search} 
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && searchDrinks()}
          style={{ flex: 1, padding: '16px', fontSize: '18px', borderRadius: '8px', border: '1px solid #ddd' }}
        />
        <button onClick={searchDrinks} style={{ padding: '0 30px', background: '#00aaff', color: 'white', border: 'none', borderRadius: '8px' }}>
          Издөө
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {drinks.map(drink => (
          <div key={drink.idDrink} onClick={() => navigate(`/cocktail/${drink.idDrink}`)} style={{ cursor: 'pointer', background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <img src={drink.strDrinkThumb} alt={drink.strDrink} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <h3 style={{ padding: '12px', margin: 0, fontSize: '18px' }}>{drink.strDrink}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

function Detail() {
  const { id } = useParams()
  const [drink, setDrink] = useState(null)

  useEffect(() => {
    axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => setDrink(res.data.drinks[0]))
  }, [id])

  if (!drink) return <div style={{ textAlign: 'center', padding: '100px' }}>Жүктөлүүдө...</div>
return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <Navbar />
      <div style={{ display: 'flex', gap: '40px', marginTop: '40px', flexWrap: 'wrap' }}>
        <img src={drink.strDrinkThumb} alt={drink.strDrink} style={{ width: '420px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }} />
        <div>
          <h1 style={{ fontSize: '42px' }}>{drink.strDrink}</h1>
          <p style={{ fontSize: '20px', color: '#666' }}>{drink.strCategory} • {drink.strAlcoholic}</p>

          <h2>Ингредиенттер</h2>
          <ul>
            {Array.from({ length: 15 }).map((_, i) => {
              const ing = drink[`strIngredient${i+1}`]
              const meas = drink[`strMeasure${i+1}`]
              return ing ? <li key={i}>{meas} {ing}</li> : null
            })}
          </ul>

          <h2>Кантип жасоо керек</h2>
          <p>{drink.strInstructions}</p>
        </div>
      </div>
      <Link to="/cocktails" style={{ marginTop: '30px', display: 'inline-block', color: '#00aaff' }}>← Коктейлдерге кайтуу</Link>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<><Navbar /><Home /></>} />
      <Route path="/cocktails" element={<Cocktails />} />
      <Route path="/cocktail/:id" element={<Detail />} />
      <Route path="/about" element={<div style={{ padding: '100px', textAlign: 'center' }}><h1>About</h1></div>} />
    </Routes>
  )
}

export default App