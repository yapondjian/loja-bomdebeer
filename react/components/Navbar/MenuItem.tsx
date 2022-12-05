import React, { useState } from "react"
import Submenu from "./Submenu"
import { CSSTransition } from "react-transition-group";

interface MenuItemProps {
    item: any
}

const MenuItem: StorefrontFunctionComponent<MenuItemProps> = ({
    item
}) => {
    const [isActive, setIsActive] = useState<boolean>(false);

    const toggleSubmenu = () => {
        setIsActive(!isActive)
    }
    
    return (
        <li 
            className="menu__item item"
            onMouseEnter={toggleSubmenu}
            onMouseLeave={toggleSubmenu}
        >
            <a className={item?.submenu?.length > 0 ? "item__link item__link--submenu" : "item__link"} href={item.link}>{item.title}</a>
                <div className="item__submenu submenu">
                    <div className="submenu__content">
                        <CSSTransition
                            in={isActive}
                            timeout={200}
                            classNames="submenu-opened"
                            unmountOnExit
                        >
                            <>
                                {item?.submenu?.length > 0 && (
                                    <Submenu submenu={item?.submenu}/>
                                )}
                                {(item.urlImage != "") && (
                                    <a className="subemnu__image-link" href={item.linkImage}>
                                        <img className="subemnu__image" src={item.urlImage} alt={item.altImage} />
                                    </a>
                                )}
                            </>
                        </CSSTransition>
                    </div>
                </div>
        </li>
    )
}

export default MenuItem