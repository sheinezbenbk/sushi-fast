import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Panier.css'
import { useCart } from './Detail.jsx'
import { sushiImages } from '../assets/sushi/index.js'

export default function Panier() {
	const { cartItems, updateQuantity, getTotal, placeOrder } = useCart()
	const navigate = useNavigate()

	const handleCommander = () => {
		const orderNumber = placeOrder()
		if (orderNumber) {
			navigate('/merci', { state: { orderNumber } })
		}
	}

	return (
		<div className="panier-container">
			<h1>Votre Panier</h1>
			{cartItems.length === 0 ? (
				<p>Votre panier est vide.</p>
			) : (
				<div className="panier-content">
					<div className="panier-items">
						{cartItems.map((item) => (
							<div key={item.id} className="panier-item">
								<div className="item-image">
									<img src={sushiImages[item.image]} alt={item.nom} />
								</div>
								<div className="item-details">
									<h3>{item.nom}</h3>
									<p>{item.pieces} pièces</p>
									<p>Prix: {item.prix}€</p>
								</div>
								<div className="item-quantity">
									<button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
									<span>{item.quantity}</span>
									<button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
								</div>
								<div className="item-total">
									{(item.prix * item.quantity).toFixed(2)}€
								</div>
							</div>
						))}
					</div>
					<div className="panier-total">
						<h2>Total: {getTotal().toFixed(2)}€</h2>
						<button className="btn-commander" onClick={handleCommander}>Commander</button>
					</div>
				</div>
			)}
			<Link to="/">
				<button className="btn-retour">Retour à l'accueil</button>
			</Link>
		</div>
	)
}