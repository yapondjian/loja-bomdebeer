import React from "react";

// import "./global.css"; // importado em styles/vtex.store-components.scss

interface ModalCustomProps {
  enableComponent: boolean;
  blockClass: string;
}

const ModalCustom: StorefrontFunctionComponent<ModalCustomProps> = ({blockClass, children}) => {
  return (
    <div className={blockClass ? `modal-custom ${blockClass}` : "modal-custom"}>
      {children}
    </div>
  );
};

export default ModalCustom