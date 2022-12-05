import React, { useEffect, useState } from "react";
import { useMedia } from "../../hooks/useMedia";
import { CSSTransition } from "react-transition-group";
import MenuItem from "./MenuItem"
import NavbarMobile from "./MenuMobile/NavbarMobile";
import LoginB2E from  "../LoginB2E"

// import "./global.css"; // importado em styles/vtex.store-components.scss

interface NavbarProps {
  blockClass?: string;
  menu: any
}

const Navbar: StorefrontFunctionComponent<NavbarProps> = ({
  blockClass,
  menu
}: any) => {
  const [isActive, setIsActive] = useState<boolean>(true)
  const isMobile = useMedia("(max-width: 1026px)");

  const scrollEvent = (prevScrollpos: number) => {
    let currentScrollPos = window.pageYOffset;

    if (prevScrollpos > currentScrollPos) {
      setIsActive(true)
    } else {
      setIsActive(true)
    }

    return currentScrollPos;
  }

  useEffect(() => {
    let prevScrollpos = window.pageYOffset;

    let waiting = false;
    let endScrollHandle: any;

    window.onscroll = () => {
      if (waiting) {
        return
      }

      waiting = true;

      clearTimeout(endScrollHandle)
      prevScrollpos = scrollEvent(prevScrollpos)

      setTimeout(function () {
        waiting = false
      }, 100)

      endScrollHandle = setTimeout(() => {
        scrollEvent(prevScrollpos)
      }, 200)
    }
  }, [])

  return isMobile ? <>
    <NavbarMobile menu={menu} />
  </>
  : <>
    <CSSTransition
      in={isActive}
      timeout={200}
      classNames="navbar-opened"
      unmountOnExit
    >
      <>
        <nav id="navbar" className={blockClass ? `navbar-custom menu ${blockClass}` : "navbar-custom menu"}>
          <ul className="menu__list">
            {menu?.map((item: any) => (
              <MenuItem item={item} />
            ))}
          </ul>
          <LoginB2E/>
        </nav>
      </>
    </CSSTransition>
  </>
};

Navbar.schema = {
  title: 'Navbar / Menu',
  type: 'object',
  properties: {
    enableComponent: {
      title: "Hide/Show Component",
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    },
    menu: {
      title: "Menu",
      type: "array",
      maxItems: 8,
      items: {
        title: "Menu Items",
        type: "object",
        properties: {
          __editorItemTitle: {
            title: "Nome do item",
            type: "string"
          },
          title: {
            title: "Título do primeiro nível do menu",
            type: "string",
            default: ""
          },
          link: {
            title: "Link menu",
            type: "string",
            default: "#"
          },
          urlImage: {
            title: "Url da imagem(314x244)",
            type: "string",
            default: ""
          },
          linkImage: {
            title: "link da imagem",
            type: "string",
            default: ""
          },
          altImage: {
            title: "Alt da imagem",
            type: "string",
            default: "Imagem"
          },
          submenu: {
            title: "Submenu",
            type: "array",
            maxItems: 12,
            items: {
              title: "Submenu Items",
              type: "object",
              properties: {
                __editorItemTitle: {
                  title: "Nome do item",
                  type: "string"
                },
                title: {
                  title: "Título do submenu",
                  type: "string",
                  default: ""
                },
                link: {
                  title: "Link do submenu",
                  type: "string",
                  default: "#"
                },
              }
            }
          }
        }
      }
    }
  }
}

export default Navbar
