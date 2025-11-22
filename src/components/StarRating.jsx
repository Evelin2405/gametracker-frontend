// src/components/StarRating.jsx

import React, { useState } from 'react';

// NOTA: Para el diseño final, se recomienda usar íconos de fuentes (ej: FontAwesome) 
// en lugar del carácter '★' para mejor calidad visual.
const starStyle = { cursor: 'pointer', color: 'gold', fontSize: '24px' };
const emptyStarStyle = { cursor: 'pointer', color: 'gray', fontSize: '24px' };

function StarRating({ rating = 0, onRatingChange = () => {} }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating-container">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <span
            key={index}
            style={ratingValue <= (hover || rating) ? starStyle : emptyStarStyle}
            onClick={() => onRatingChange(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default StarRating;