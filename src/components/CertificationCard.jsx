import React from 'react';

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const CertificationCard = ({ certification }) => (
  <div className="cert-card">
    <div className="cert-thumb">
      <img
        src={certification.image}
        alt={certification.title}
        onError={e => { e.target.style.display = 'none'; }}
      />
      <span>Certificate Preview</span>
    </div>
    <div className="cert-body">
      <p className="cert-title">{certification.title}</p>
      <p className="cert-issuer">{certification.issuer}</p>
      <p className="cert-link cert-coming-soon">
        🕐 Updated Soon
      </p>
    </div>
  </div>
);

export default CertificationCard;
