import React, { useState } from 'react';

// Image avec repli élégant (emoji + dégradé) si l'URL casse.
const SmartImage = ({ src, alt, emoji = '🍽️', wrapperClass = '', imgClass = '' }) => {
  const [ok, setOk] = useState(true);
  return (
    <div className={wrapperClass}>
      <div className="media-fallback" aria-hidden="true">{emoji}</div>
      {ok && src && (
        <img
          src={src}
          alt={alt}
          className={imgClass}
          loading="lazy"
          onError={() => setOk(false)}
        />
      )}
    </div>
  );
};

export default SmartImage;
