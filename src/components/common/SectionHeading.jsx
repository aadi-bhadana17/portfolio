import React from 'react';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="section-heading">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="section-divider"></div>
    </div>
  );
};

export default SectionHeading;
