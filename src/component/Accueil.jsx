import React, { useState, useEffect } from 'react'
import './Accueil.css'
import boxes from '../../boxes.json'
import { sushiImages } from '../assets/sushi/index.js'
import detailBtn from '../assets/image/detail.png'
import { useCart } from './Detail.jsx'

export default function Accueil() {
	const [data, setData] = useState([])
	const [selectedBox, setSelectedBox] = useState(null)
	const [isPopupOpen, setIsPopupOpen] = useState(false)
	const { addToCart, updateQuantity, cartItems } = useCart()

	useEffect(() => {
		setData(boxes)
	}, [])

	const handleDetail = (box) => {
		setSelectedBox(box)
		setIsPopupOpen(true)
	}

	const handleAdd = (box) => {
		addToCart(box)
	}

	const handleMinus = (box) => {
		const existing = cartItems.find(item => item.id === box.id)
		if (existing && existing.quantity > 0) {
			updateQuantity(box.id, existing.quantity - 1)
		}
	}

	return (
		<div className="accueil-container">
			<h1>Nos Boxes</h1>
			<div className="boxes-grid">
				{data.map((box) => (
					<div key={box.id} className="box-card">
						<div className="box-image-wrapper">
							<div className="box-image">
								<img src={sushiImages[box.image]} alt={box.nom} className="sushi-img" />
							</div>
							<button 
								className="detail-btn"
								onClick={() => handleDetail(box)}
								title="Voir les détails"
							>
								<img src={detailBtn} alt="Détails" />
							</button>
						</div>
						<div className="box-info">
							<h3 className="box-nom">{box.nom}</h3>
							<div className="box-footer">
								<p className="box-details">
									{box.pieces} pièces • {box.prix}€
								</p>
								<div className="box-actions">
									<button className="btn-qty minus" onClick={() => handleMinus(box)}>−</button>
									<span className="quantity">{cartItems.find(item => item.id === box.id)?.quantity || 0}</span>
									<button className="btn-qty plus" onClick={() => handleAdd(box)}>+</button>
								</div>
							</div>
						</div>
					</div>
				))}
			</div>
			{isPopupOpen && selectedBox && (
				<div className="popup-overlay" onClick={() => setIsPopupOpen(false)}>
					<div className="popup-content" onClick={(e) => e.stopPropagation()}>
						<div className="popup-header">
							<img src={sushiImages[selectedBox.image]} alt={selectedBox.nom} className="popup-img" />
							<div className="popup-title">
								<h2>{selectedBox.nom}</h2>
								<p>{selectedBox.pieces} pièces • {selectedBox.prix}€</p>
							</div>
						</div>
						<div className="popup-details">
							<div className="detail-section">
								<h3>Aliments:</h3>
								<ul>
									{selectedBox.aliments.map((aliment, index) => (
										<li key={index}>{aliment.nom} - Quantité: {aliment.quantite}</li>
									))}
								</ul>
							</div>
							<div className="detail-section">
								<h3>Saveurs:</h3>
								<ul>
									{selectedBox.saveurs.map((saveur, index) => (
										<li key={index}>{saveur}</li>
									))}
								</ul>
							</div>
						</div>
						<button className="close-btn" onClick={() => setIsPopupOpen(false)}>Fermer</button>
					</div>
				</div>
			)}
		</div>
	)
}
