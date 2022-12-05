import React, { useEffect, useState } from "react";
import axios from 'axios'

import "./global.css"; // importado em styles/vtex.store-components.scss

interface CollaboratorFormProps {
  type: string
}

const CollaboratorForm: StorefrontFunctionComponent<CollaboratorFormProps> = ({type}) => {
  const [formConfig, setFormConfig] = useState({
    title: "",
    label: "",
    type: "",
    placeholder: ""
  })
  const [inputText, setInputText] = useState("")
  const [inputHidden, setInputHidden]: any = useState()
  const [loading, setLoading]: any = useState(false)


  const handleChange = (event: any) => {
    setInputText(event.target.value);
  }

  const handleSubmitForm = (event: any) => {
    event.preventDefault()
    event.stopPropagation()

    setLoading(true)
    if (inputHidden.value == "email") {
      const domain = inputText.substring(inputText.lastIndexOf("@") +1);
      axios.post('/_v/api/dominio/', { dominio: domain })
        .then((response) => {
          if (response?.data) {
            sessionStorage.setItem("colaborador", "true")
            setTimeout(() => window.location.href = "/login", 2000)
          } else {
            console.log("Domínio inexistente!");
            setLoading(false)
          }
        })
        .catch((error) => {
          console.error("ERROR: ", error);
          setLoading(false)
        });
    } else {
      axios.post('/_v/api/matricula/', { matricula: inputText })
        .then((response) => {
          if (response?.data) {
            sessionStorage.setItem("colaborador", "true")
            setTimeout(() => window.location.href = "/login", 2000)
          } else {
            console.log("Matrícula inexistente!");
            setLoading(false)
          }
        })
        .catch((error) => {
          console.error("ERROR: ", error);
          setLoading(false)
        });
    }
    
  }
  
  useEffect(() => {
    if (type == "email") {
      setFormConfig({
        title: "Entrar com e-mail",
        label: "E-Mail",
        type: "email",
        placeholder: "Insira seu e-mail"
      })
    } else {
      setFormConfig({
        title: "Entrar com a matricula",
        label: "N° de Matricula",
        type: "number",
        placeholder: "Número"
      })
    }
  }, [])

  return (
    <>
      <form className="form" onSubmit={handleSubmitForm}>
        <div className="form__header header">
          <p className="header__text">{formConfig.title}</p>
        </div>

        {loading 
          ?<span>Verificando...</span> 
          : (
            <div className="form__cotent content">
              <label htmlFor={type} className="content__label">{formConfig.label}</label>
              <input 
                className="content__input" 
                type={formConfig.type} 
                name={type} 
                id={type} 
                onChange={handleChange} 
                placeholder={formConfig.placeholder}
              />
              <input type="hidden" name={type} value={type} ref={input => setInputHidden(input)} />
            </div>
          )
        }
        <div className="form__footer footer">
          <button className="footer__button" type="submit">Enviar</button>
        </div>
      </form>
    </>
  )
};

export default CollaboratorForm