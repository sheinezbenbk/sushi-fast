import React from 'react'
import { Link } from 'react-router-dom'
import './Historique.css'
import { useCart } from './Detail.jsx'
import { sushiImages } from '../assets/sushi/index.js'

export default function Historique() {
	const { orders } = useCart()

	return (
		<div className="historique-container">
			<h1>Historique des achats</h1>
			{orders.length === 0 ? (
				<p>Aucun achat effectué.</p>
			) : (
				<div className="historique-orders">
					{orders.map((order) => (
						<div key={order.id} className="order-card">
							<h2>Commande {order.id}</h2>
							<p>Date: {new Date(order.date).toLocaleDateString()}</p>
							<div className="order-items">
								{order.items.map((item) => (
									<div key={item.id} className="order-item">
										<img src={sushiImages[item.image]} alt={item.nom} />
										<div>
											<h4>{item.nom}</h4>
											<p>Quantité: {item.quantity}</p>
											<p>Prix: {(item.prix * item.quantity).toFixed(2)}€</p>
										</div>
									</div>
								))}
							</div>
							<p className="order-total">Total: {order.total.toFixed(2)}€</p>
						</div>
					))}
				</div>
			)}
			<Link to="/">
				<button className="btn-retour">Retour à l'accueil</button>
			</Link>
		</div>
	)
}
