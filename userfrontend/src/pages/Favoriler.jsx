import React, { useState, useEffect } from 'react';
import IlanCard from '../components/IlanCard';

const Favoriler = () => {
  const [favoriler, setFavoriler] = useState([]);

  useEffect(() => {
    const loadFavoriler = () => {
      const stored = JSON.parse(localStorage.getItem('favoriler')) || [];
      setFavoriler(stored);
    };

    loadFavoriler();

    // Listen for the custom event when a favorite is toggled
    window.addEventListener('favorilerUpdated', loadFavoriler);
    return () => window.removeEventListener('favorilerUpdated', loadFavoriler);
  }, []);

  return (
    <div className="container py-5 min-vh-100">
      <div className="d-flex align-items-center mb-4 pb-2 border-bottom">
        <i className="bi bi-heart-fill text-danger fs-3 me-3"></i>
        <h2 className="mb-0 fw-bold">Favori İlanlarım</h2>
      </div>

      {favoriler.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-heart text-muted" style={{ fontSize: '4rem' }}></i>
          <h4 className="mt-3 text-muted">Henüz favorilere eklediğiniz bir ilan bulunmuyor.</h4>
          <p className="text-muted">İlgilendiğiniz ilanları kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz.</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {favoriler.map((ilan) => (
            <div className="col" key={ilan._id}>
              <IlanCard ilan={ilan} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favoriler;
