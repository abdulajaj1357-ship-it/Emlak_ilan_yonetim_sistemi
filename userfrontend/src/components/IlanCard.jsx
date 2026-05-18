import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const IlanCard = ({ ilan }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favoriler = JSON.parse(localStorage.getItem('favoriler')) || [];
    const varMi = favoriler.find(f => f._id === ilan._id);
    if(varMi) setIsFavorite(true);
  }, [ilan._id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    let favoriler = JSON.parse(localStorage.getItem('favoriler')) || [];
    if(isFavorite) {
      favoriler = favoriler.filter(f => f._id !== ilan._id);
      setIsFavorite(false);
    } else {
      favoriler.push(ilan);
      setIsFavorite(true);
    }
    localStorage.setItem('favoriler', JSON.stringify(favoriler));
    window.dispatchEvent(new Event('favorilerUpdated'));
  };
  const getImageUrl = (path) => {
    if (!path) return "/placeholder.svg";
    const normalized = path.replace(/\\/g, '/');
    return `http://localhost:5000${normalized.startsWith('/') ? '' : '/'}${normalized}`;
  };

  // Resim kontrolü (backend'den gelen resimler array ise ilkini al)
  const imageSrc =
    ilan.resimler && ilan.resimler.length > 0
      ? getImageUrl(ilan.resimler[0])
      : "/placeholder.svg";

  return (
    <div className="card h-100 theme-card position-relative border-0 shadow-sm" aria-hidden="true">
      <button 
        onClick={toggleFavorite}
        className="position-absolute top-0 end-0 m-3 btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center"
        style={{ width: "38px", height: "38px", zIndex: 10, border: "none", backgroundColor: "rgba(255, 255, 255, 0.9)" }}
        title={isFavorite ? "Favorilerden Çıkar" : "Favorilere Ekle"}
      >
        <i className={`bi ${isFavorite ? "bi-heart-fill text-danger fs-5" : "bi-heart text-danger fs-5"}`}></i>
      </button>

      <Link to={`/ilan/${ilan._id}`} className="text-decoration-none">
        <div className="ratio ratio-4x3 bg-light border-bottom border-light-subtle rounded-top overflow-hidden ilan-img-wrapper">
          <img
            src={imageSrc}
            className="card-img-top object-fit-cover w-100 h-100"
            alt={ilan.baslik}
            loading="lazy"
            onError={(e) => { e.target.onerror = null; e.target.src = "/placeholder.svg"; }}
          />
        </div>
      </Link>

      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title text-truncate fw-bold mb-1 fs-5">
          <Link to={`/ilan/${ilan._id}`} className="text-decoration-none text-reset">
            {ilan.baslik}
          </Link>
        </h5>
        
        <p className="card-text text-muted small mb-3">
          {ilan.ilce}, {ilan.sehir}
        </p>

        <div className="d-flex gap-3 mb-4 mt-auto text-muted small fw-medium">
          <span className="d-flex align-items-center">
            <i className="bi bi-house-door me-2"></i> {ilan.emlakTipi}
          </span>
          {ilan.odaSayisi && (
            <span className="d-flex align-items-center">
              <i className="bi bi-door-open me-2"></i> {ilan.odaSayisi}
            </span>
          )}
          {ilan.metrekare && (
            <span className="d-flex align-items-center">
              <i className="bi bi-arrows-fullscreen me-2"></i> {ilan.metrekare} m²
            </span>
          )}
        </div>

        <h4 className="text-primary-custom mb-0 fw-bold mt-auto fs-3">
          {ilan.fiyat.toLocaleString("tr-TR")} ₺
        </h4>
      </div>
    </div>
  );
};

export default IlanCard;
