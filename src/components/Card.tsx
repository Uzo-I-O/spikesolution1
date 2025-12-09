import React from 'react';
import { CardConfig } from '../types';
import './Card.css';

interface CardProps {
  config: CardConfig;
  onAction?: (action: string) => void;
}

export const Card: React.FC<CardProps> = ({ config, onAction }) => {
  const { variant, media, content, actions } = config;

  const renderPropertyCard = () => {
    const propertyContent = content as any;
    return (
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{propertyContent.title}</h3>
          <p className="card-location">{propertyContent.location}</p>
        </div>
        <div className="card-price">{propertyContent.price}</div>
        <div className="card-details">
          <span className="detail-item">
            <span className="detail-icon">🛏️</span>
            {propertyContent.bedrooms} Bedrooms
          </span>
          <span className="detail-item">
            <span className="detail-icon">🚿</span>
            {propertyContent.bathrooms} Bathrooms
          </span>
          <span className="detail-item">
            <span className="detail-icon">📐</span>
            {propertyContent.sqft} sqft
          </span>
        </div>
      </div>
    );
  };

  const renderProductCard = () => {
    const productContent = content as any;
    return (
      <div className="card-content">
        <div className="card-header">
          <p className="card-brand">{productContent.brand}</p>
          <h3 className="card-title">{productContent.title}</h3>
        </div>
        <div className="card-rating">
          <span className="stars">{'★'.repeat(Math.floor(productContent.rating))}</span>
          <span className="rating-text">
            {productContent.rating} ({productContent.reviews} reviews)
          </span>
        </div>
        <div className="card-price">{productContent.price}</div>
        <div className="card-stock">
          {productContent.inStock ? (
            <span className="in-stock">✓ In Stock</span>
          ) : (
            <span className="out-of-stock">✗ Out of Stock</span>
          )}
        </div>
      </div>
    );
  };

  const handleActionClick = (action: string) => {
    if (onAction) {
      onAction(action);
    }
  };

  return (
    <div className={`card card-${variant}`}>
      <div className="card-media">
        <img src={media} alt={content.title || 'Card image'} />
      </div>
      {variant === 'property' ? renderPropertyCard() : renderProductCard()}
      <div className="card-actions">
        {actions.map((action, index) => (
          <button
            key={index}
            className={`card-action-btn card-action-${action.type}`}
            onClick={() => handleActionClick(action.action)}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

