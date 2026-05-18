import React from 'react';

const StatCard = ({ title, count, icon, color, onClick }) => {
  return (
    <div className="col-md-3 col-sm-6">
      <div 
        className={`card border-0 shadow-sm text-white ${color}`} 
        style={{ cursor: "pointer", transition: "0.3s", borderRadius: "15px" }}
        onClick={onClick}
        onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
        onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
      >
        <div className="card-body d-flex align-items-center p-4">
          <div className="flex-grow-1">
            <h6 className="text-uppercase mb-1" style={{ fontSize: "0.8rem", opacity: 0.8 }}>{title}</h6>
            <h2 className="fw-bold mb-0">{count}</h2>
          </div>
          <i className={`bi ${icon}`} style={{ fontSize: "2.5rem", opacity: 0.5 }}></i>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
