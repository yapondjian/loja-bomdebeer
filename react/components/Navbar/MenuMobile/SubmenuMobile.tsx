import React from "react";
import { CSSTransition } from "react-transition-group";

// import "./global.css"; // importado em styles/vtex.store-components.scss

interface SubmenuMobileProps {
  item: any,
  callback: Function,
  isActive: number | null,
  id: number
}

const SubmenuMobile: StorefrontFunctionComponent<SubmenuMobileProps> = ({
  item,
  callback,
  isActive,
  id
}: any) => {

  return (
    <>
      <CSSTransition
        in={isActive == id}
        timeout={300}
        classNames="submenu-opened"
        unmountOnExit
      >
        <div className="item__submenu submenu">
          <div className="submenu__header" onClick={callback}>
            <span className="submenu__arrow submenu__arrow--left"></span>
            {item.title}
          </div>
          <div className="submenu__content">
            {item?.submenu?.length > 0 && (
              <ul className="submenu__list">
                {item?.submenu?.map((submenuItem: any, index: number) => (
                  <li key={index} className="submenu__item">
                      <a className="submenu__link" href={submenuItem.link}>{submenuItem.title}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </CSSTransition>
    </>
  );
};

export default SubmenuMobile