import React from "react";

// import "./global.css"; // importado em styles/vtex.store-components.scss

const Header: StorefrontFunctionComponent = ({children}) => {
  return (
    <div className="header-wrapper">
      {children}
    </div>
  );
};

export default Header