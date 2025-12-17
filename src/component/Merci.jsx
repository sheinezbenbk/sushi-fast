import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Merci.css'
import logo from '../assets/image/logosushi.png'

export default function Merci() {
	const location = useLocation()
	const orderNumber = location.state?.orderNumber || 'Inconnu'

	return (
		<div className="merci-container">
			<div className="merci-content">
				<img src={logo} alt="Logo Sushi Fast" className="merci-logo" />
				<h1>Merci pour votre commande !</h1>
				<p>Votre commande a été enregistrée avec succès.</p>
				<p className="order-number">Numéro de commande : <strong>{orderNumber}</strong></p>
				<Link to="/">
					<button className="btn-retour">Retour à l'accueil</button>
				</Link>
			</div>
		</div>
	)
}