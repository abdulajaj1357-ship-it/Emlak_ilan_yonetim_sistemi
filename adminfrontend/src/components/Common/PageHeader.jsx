import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, btnText, btnLink }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h3 className="fw-bold">{title}</h3>
      {btnText && btnLink && (
        <Link to={btnLink} className="btn btn-danger">
          + {btnText}
        </Link>
      )}
    </div>
  );
};

export default PageHeader;
