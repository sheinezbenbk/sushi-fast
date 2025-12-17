import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './component/Header'
import Footer from './component/Footer'
import Accueil from './component/Accueil'
import Panier from './component/Panier'
import Merci from './component/Merci'
import Historique from './component/Historique'
import { CartProvider } from './component/Detail.jsx'

function App() {
  return (
    <CartProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/merci" element={<Merci />} />
          <Route path="/historique" element={<Historique />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>
  )
}

export default App
