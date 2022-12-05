import React from "react";

// import "./global.css"; // importado em styles/vtex.store-components.scss

const Footer: StorefrontFunctionComponent = ({children}) => {
  return (
    <div className="footer-wrapper">
      {children}
    </div>
  );
};

export default Footer