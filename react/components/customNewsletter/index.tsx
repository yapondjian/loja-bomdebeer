import React, { useReducer, useState } from 'react'
import axios from 'axios'

const formReducer = (state: any, event: any) => {
  return {
      ...state,
      [event.name]: event.value
  }
}
interface customNewsletterProps {
  coupomNewsletter: string
}

export const customNewsletter: StorefrontFunctionComponent<customNewsletterProps> = ({
    coupomNewsletter = 'BEMVINDO10'
}) => {
  //@ts-ignore
  const [formData, setFormData] = useReducer(formReducer)
  const [displayActive, setDisplayActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);

  const handleChange = (event: any) => {
    const saveData = {
        name: event.target.name,
        value: event.target.value
    }
//@ts-ignore
    setFormData(saveData);
  }

  const customHandleSubmit = (event: any) => {
    event.preventDefault();

    axios.patch('/api/dataentities/NL/documents', formData)
      .then((response) => {
        setDisplayActive(true)
        console.log(response);

      }, (error) => {
        setErrorMessage(true)
        console.log(error);

    });
  }

  return (
    <>
        {displayActive ?
          <div className='discount--coupom'>
            <h2 className='coupom--title'>PARABÉNS! VOCÊ GANHOU 10% OFF PARA SUA PRIMEIRA COMPRA COM O CUPOM</h2>
            <div className="customCg-codeContainer">
                <p className='coupom--name'> {coupomNewsletter} </p>
                {/* <button onClick={() => { navigator.clipboard.writeText(coupomNewsletter) }} >Copiar</button> */}
            </div>
                <span className='coupom--info'>*Válido para a primeira compra no site, único uso por CPF. Desconto não cumulativo a outras promoções.</span>
          </div>

          :
          <>

          <div className="vtex-rich-text-0-x-container vtex-rich-text-0-x-container--modal-title flex tl items-start justify-start t-body c-on-base">
          <div className="vtex-rich-text-0-x-wrapper vtex-rich-text-0-x-wrapper--modal-title">
          <p className="lh-copy vtex-rich-text-0-x-paragraph vtex-rich-text-0-x-paragraph--modal-title">
            CADASTRE-SE PARA ACESSO AS OFERTAS E CONTEÚDOS EXCLUSIVOS!
          </p>
        </div>
      </div>
      <div className="flex-layout-row-wrapper">
          <form
            onSubmit={customHandleSubmit}
          >
            <div className="vtex-store-newsletter-1-x-nameInputContainer vtex-store-newsletter-1-x-nameInputContainer--side">
              <label className="vtex-input w-100">
                <div className="vtex-input-prefix__group flex flex-row items-stretch overflow-hidden br2 bw1 b--solid b--muted-4 hover-b--muted-3 h-regular ">
                  <input
                    onChange={handleChange}
                    className="vtex-styleguide-9-x-input ma0 border-box vtex-styleguide-9-x-hideDecorators vtex-styleguide-9-x-noAppearance br2   w-100 bn outline-0 bg-base c-on-base b--muted-4 hover-b--muted-3 t-body ph5 "
                    name="nome"
                    required={true}
                    placeholder="nome"
                    type="text"
                    id="newsletter-input-name"
                  />
                </div>
              </label>
            </div>
            <div className="vtex-store-newsletter-1-x-emailInputContainer vtex-store-newsletter-1-x-emailInputContainer--side">
              <label className="vtex-input w-100">
                <div className="vtex-input-prefix__group flex flex-row items-stretch overflow-hidden br2 bw1 b--solid b--muted-4 hover-b--muted-3 h-regular ">
                  <input
                    onChange={handleChange}
                    className="vtex-styleguide-9-x-input ma0 border-box vtex-styleguide-9-x-hideDecorators vtex-styleguide-9-x-noAppearance br2   w-100 bn outline-0 bg-base c-on-base b--muted-4 hover-b--muted-3 t-body ph5 "
                    name="email"
                    required={true}
                    placeholder="email"
                    type="email"
                    id="newsletter-input-email"
                  />
                </div>
              </label>
            </div>
            <div className="vtex-store-newsletter-1-x-confirmationCheckboxContainer">
              <input
                required={true}
                name="newsletter-confirmation"
                type="checkbox"
              />

              <label
                className="vtex-checkbox__label w-100 c-on-base pointer"
              >
                Eu concordo com os Termos &amp; Condições e Política de
                Privacidade
              </label>
            </div>
            <div className="vtex-store-newsletter-1-x-formSubmitContainer vtex-store-newsletter-1-x-formSubmitContainer--side">
              <button
                className="vtex-button bw1 ba fw5 v-mid relative pa0 lh-solid br2 min-h-regular t-action bg-action-primary b--action-primary c-on-action-primary hover-bg-action-primary hover-b--action-primary hover-c-on-action-primary pointer "
                type="submit"
              >
                <div className="vtex-button__label flex items-center justify-center h-100 ph6 ">
                  CADASTRAR
                </div>
              </button>
            </div>
            {
              errorMessage &&
              <div>
                Ops... Algo deu errado :(
                <br />
                Tente novamente mais tarde
              </div>
            }
          </form>


      </div>
      </>
        }
    </>
  )
}

customNewsletter.schema = {
  title: 'Newsletter Side Modal',
  description: '',
  type: 'object',
  properties: {
    "coupomNewsletter": {
      "title": "Cupom do Newsletter",
      "type": "string",
      "default": " "
    },
  }
}
