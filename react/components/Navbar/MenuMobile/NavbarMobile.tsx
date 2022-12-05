import React, { useEffect, useState } from "react";
import SubmenuMobile from "./SubmenuMobile";
import LoginB2E from  "../../LoginB2E";
// import "./global.css"; // importado em styles/vtex.store-components.scss

interface NavbarMobileProps {
  blockClass?: string;
  menu: any
}

const NavbarMobile: StorefrontFunctionComponent<NavbarMobileProps> = ({
  blockClass,
  menu
}: any) => {
  const [isActive, setIsActive] = useState<number | null>(null);

  const handleToggleSumbenu = (event: any, id: number) => {
    event.preventDefault()
    event.stopPropagation()

    setIsActive(id)
  }

  useEffect(() => {
    const closeButton = document.querySelector(".vtex-store-drawer-0-x-closeIconContainer--menu-mobile")
    const overlayDrawer = document.querySelector(".vtex-store-drawer-0-x-overlay--menu-mobile")
    closeButton?.addEventListener("click", () => {
      setIsActive(null)
    })
    overlayDrawer?.addEventListener("click", () => {
      setIsActive(null)
    })
  }, [])

  return (
    <>
      <nav id="navbar-mobile" className={blockClass ? `navbar-mobile-custom menu-mobile ${blockClass}` : "navbar-mobile-custom menu-mobile"}>
          <ul className="menu-mobile__list">
            {menu?.map((item: any, index: number) => (
              <li className="menu-mobile__item item">
                <a className="item__link" href={item.link}>
                  {item.title}
                  <span onClick={(event) => handleToggleSumbenu(event, index)} className="submenu__arrow submenu__arrow--right"></span>
                </a>
                <SubmenuMobile item={item} callback={handleToggleSumbenu} isActive={isActive} id={index}/>

              </li>
            ))}
          </ul>
          <LoginB2E/>
        </nav>
    </>
  );
};

export default NavbarMobile
