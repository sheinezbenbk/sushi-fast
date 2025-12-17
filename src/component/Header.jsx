import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import logo from '../assets/image/logosushi.png'
import panier from '../assets/image/panier.png'
import historique from '../assets/image/historique.png'
import { useCart } from './Detail.jsx'

export default function Header() {
	const { getItemCount } = useCart()

	return (
		<header className="site-header">
			<div className="header-inner">
				<div className="brand-text">
					<Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
						<h1 className="site-title">Sushi Fast</h1>
					</Link>
				</div>

				<div className="brand-logo-center">
					<Link to="/">
						<img src={logo} alt="Logo" className="brand-logo" />
					</Link>
				</div>


				<div className="actions">
					<Link to="/historique" style={{ textDecoration: 'none' }}>
						<button className="btn-historique">
							<img src={historique} alt="Historique" className="historique-icon" />
						</button>
					</Link>
                    <Link to="/panier">
                      <button className="btn-cart">
                        <img src={panier} alt="Panier" className="cart-icon" />
                        <span className="cart-badge">{getItemCount()}</span>
                      </button>
                    </Link>
				</div>
			</div>
		</header>
	)
}

