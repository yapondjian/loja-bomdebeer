import React from "react";

// import "./global.css"; // importado em styles/vtex.store-components.scss

const Home: StorefrontFunctionComponent = ({ children }: any) => {

  return (
    <div className="home-wrapper">
      {children}
    </div>
  );
};

export default Home