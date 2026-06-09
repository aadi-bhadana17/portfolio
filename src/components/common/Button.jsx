import React from 'react';

const Button = ({ children, variant = 'primary', href, onClick, type = 'button', className = '' }) => {
  const baseClass = `btn btn-${variant} ${className}`;

  if (href) {
    // If it's an anchor link (starts with #) or external link
    const isExternal = href.startsWith('http') || href.startsWith('mailto:');
    return (
      <a 
        href={href} 
        className={baseClass}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
