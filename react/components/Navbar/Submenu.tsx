import React from "react"

interface SubmenuProps {
    submenu: any
}

const Submenu: StorefrontFunctionComponent<SubmenuProps> = ({
    submenu
}) => {
    return (
        <ul className="submenu__list">
            {submenu?.map((submenuItem: any, index: number) => (
                <li key={index} className="submenu__item">
                    <a className="submenu__link" href={submenuItem.link}>{submenuItem.title}</a>
                </li>
            ))}
        </ul>
    )
}

export default Submenu