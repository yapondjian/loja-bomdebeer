import axios from 'axios'
import React, { useEffect, useState } from 'react'
import CollaboratorForm from './Form'
//import { useOrderForm } from 'vtex.order-manager/OrderForm'
import { useRenderSession } from 'vtex.session-client'
import './global.css'

//@ts-ignore
const LoginB2E: StorefrontFunctionComponent = () => {
  const [userEmail, setUserEmail] = useState<any>(null)
  const { session } = useRenderSession() as any

  useEffect(() => {
    if (session) {
      console.log(session, 'session')

      if (session?.namespaces?.profile && session?.namespaces?.profile.email) {
        setUserEmail(session?.namespaces?.profile?.email)
      }
      console.log(session, 'session--2')
    }
  }, [session])

  // console.log("CLIENTE", clientProfileData)

  // if (!clientProfileData) {
  //   return false
  // }

  const [isActive, setIsActive] = useState(false)
  const [formIsActive, setFormIsActive] = useState(false)
  const [formType, setFormType] = useState('email')

  const handleOverlayClick = (event: any) => {
    event.preventDefault()
    event.stopPropagation()
    setIsActive(false)
    setFormIsActive(false)
  }

  const handleFormButtonOpen = (event: any, type: string) => {
    event.preventDefault()
    event.stopPropagation()

    setFormType(type)
    setFormIsActive(true)
  }

  useEffect(() => {
    // const orderform = JSON.parse(localStorage.getItem('orderform') || "")
    const hasColaborador = sessionStorage.getItem('colaborador') || ''

    console.log('USER EMAIL', userEmail, hasColaborador)

    setTimeout(() => {
      console.log('USER EMAIL timeout', userEmail, hasColaborador)
    }, 3000)

    if (userEmail && hasColaborador != '') {
      axios
        .post('/_v/api/user/', { email: userEmail?.value })
        .then(response => {
          const data = response.data
          console.log('DATA', data)
          if (data.length && !data[0].colaborador) {
            console.log('user => ', data[0])
            axios
              .post('/_v/api/user/update', {
                colaborador: hasColaborador,
                id: data[0]?.id,
              })
              .then(() => {
                sessionStorage.removeItem('colaborador')
                setTimeout(() => (window.location.href = '/'), 300)
              })
              .catch(error => {
                console.log('ERR: ', error)
              })
          } else {
            axios
              .post('/_v/api/user/save', {
                colaborador: hasColaborador,
                email: userEmail?.value,
              })
              .then(() => {
                sessionStorage.removeItem('colaborador')
                setTimeout(() => (window.location.href = '/'), 300)
              })
              .catch(error => {
                console.log('ERR: ', error)
              })
          }
        })
        .catch(error => {
          console.log('ERR: ', error)
        })
    }
  }, [userEmail])

  return (
    <div id="collaborator" className="collaborator-wrapper">
      <span
        className="collaborator-wrapper__modal-trigger"
        onClick={() => setIsActive(true)}
      >
        Colaborador
      </span>
      {isActive && (
        <div className="collaborator-modal-wrapper">
          <span
            className="collaborator-modal-wrapper__overlay"
            onClick={handleOverlayClick}
          ></span>
          <div className="collaborator-modal-wrapper__area">
            {!formIsActive ? (
              <div className="collaborator-modal-wrapper__actions">
                <img
                  className="collaborator-modal-wrapper__image"
                  src="/arquivos/logo-black.png"
                  alt="Logo"
                />
                <p className="collaborator-modal-wrapper__text">
                  Acesse a sua conta
                </p>
                <button
                  className="collaborator-modal-wrapper__button collaborator-modal-wrapper__button--email"
                  onClick={event => handleFormButtonOpen(event, 'email')}
                >
                  Entra com E-mail
                </button>
                <button
                  className="collaborator-modal-wrapper__button collaborator-modal-wrapper__button--matricula"
                  onClick={event => handleFormButtonOpen(event, 'matricula')}
                >
                  Entrar com a matricula
                </button>
              </div>
            ) : (
              <CollaboratorForm type={formType} />
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default LoginB2E
