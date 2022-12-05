import React, {useReducer, useState} from "react";
import CheckboxLayout from "./checkboxLayout";
import './global.css'
import axios from 'axios';
const formReducer = (state, event) => {
    return {
        ...state,
        [event.name]: event.value
    }
}

const PrivacidadeForm = () => {
  const [formData, setFormData] = useReducer(formReducer)
  const [displayActive, setDisplayActive] = useState(false);

  const handleCheckBoxChange = (event) => {
      const saveCheck = {
        name: event.target.name,
        value: event.target.checked
    }
    setFormData(saveCheck);
  }; 

  const handleChange = (event) => {
    const saveData = {
        name: event.target.name,
        value: event.target.value
    }
    
    setFormData(saveData);
  }
  
  const customHandleSubmit = (event) => {
    event.preventDefault();
    console.log("my form is here", formData)

    axios.patch('/api/dataentities/PV/documents', formData)
      .then((response) => {
        setDisplayActive(true)
        console.log(response);
      }, (error) => {
      console.log(error);
    });
  }


  return (
    <section className="privacidadeForm">
     {
       displayActive ? 

       <div className="privacidadeForm-success">
          <h2 className="privacidadeForm-success">
              Obrigado, formulário enviado com sucesso!
          </h2>
        </div>
      :
      <>
        <h2 className="privacidadeForm-title">Qual seu relacionamento conosco: *</h2> 
        <form action="" onSubmit={customHandleSubmit}> 
          {/* checkbox row 1 */}
          <div className="privacidadeForm-row privacidadeForm-row--flex-start">
            <div className="privacidadeForm-col">
              <CheckboxLayout name="client" change={handleCheckBoxChange} label="Sou Cliente" />
              <CheckboxLayout name="provider" change={handleCheckBoxChange} label="Sou Fornecedor" />
              <CheckboxLayout name="attorney" change={handleCheckBoxChange} label="Sou Procurador" />
            </div>
            {/* checkbox row 2 */}
            
            <div className="privacidadeForm-col">
              <CheckboxLayout name="employee" change={handleCheckBoxChange} label="Empregado (ou ex-empregado)" />
              <CheckboxLayout name="consumer" change={handleCheckBoxChange} label="Sou Consumidor" />
            </div>
          </div>

          {/* dados do usuario */}

          <h2 className="privacidadeForm-title">Dados do Titular para verificação e atendimento de sua solicitação:</h2>

          <div className="privacidadeForm-row privacidadeForm-row--flex-start">
            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="">Primeiro nome*</label>
              
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="firstName"
                  required={true}
                  type="text"
                  />

            </div>

            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="" >Sobrenome*</label>
                
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="lastName"
                  required={true}
                  type="text"
                />
            </div>

          </div>

          {/* cpf / rg */}
          <div className="privacidadeForm-row privacidadeForm-row--flex-start">
            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="">CPF*</label>
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="cpf"
                  required={true}
                  type="text"
                  />
            </div>
            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="">RG*</label>
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="rg"
                  required={true}
                  type="text"
                />
            </div>
          </div>

          {/* email / telefone */}
          <div className="privacidadeForm-row privacidadeForm-row--flex-start">
            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="">E-mail do Titular*</label>
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="email"
                  required={true}
                  type="email"
                  />
            </div>
            <div className="privacidadeForm-content">
              <label className="privacidadeForm-input-label" htmlFor="">Telefone*</label>
                <input
                  onChange={handleChange}
                  className="privacidadeForm-input"
                  name="phone"
                  required={true}
                  type="tel"
                  />
            </div>
          </div>

          <h2 className="privacidadeForm-title">Selecione uma das opções desejada, de acordo com o art. 18 da LGPD: *</h2>

          {/*  checkbox-2 row 1 */}
          <div className="privacidadeForm-row-checkbox">

            <div className="privacidadeForm-col">
              <CheckboxLayout name="myPersonalData" change={handleCheckBoxChange} label="Saber se tratam meus dados pessoais" />
              <CheckboxLayout name="myPersonalDataAreProcessed" change={handleCheckBoxChange} label="Saber se tratam meus dados pessoais" />
              <CheckboxLayout name="updateOrFix" change={handleCheckBoxChange} label="Atualizar, corrigir ou complementar meus dados" />
              <CheckboxLayout name="modifyMyData" change={handleCheckBoxChange} label="Modificar meus dados para que eu não seja identificado" />
              <CheckboxLayout name="stopUsingMyData" change={handleCheckBoxChange} label="Interromper a utilização de meus dados" />
            </div>

            {/*  checkbox-2 row 2 */}
      
            <div className="privacidadeForm-col">
              <CheckboxLayout name="deleteMyExcessiveData" change={handleCheckBoxChange} label="Eliminar meus dados excessivos ou em desacordo com a LGPD" />
              <CheckboxLayout name="requestPortability" change={handleCheckBoxChange} label="Solicitar a portabilidade de meus dados" />
              <CheckboxLayout name="deleteMyPersonalData" change={handleCheckBoxChange} label="Solicitar a eliminação de dados pessoais tratados com base no meu consentimento" />
              <CheckboxLayout name="whichPublicEntitiesAndPrivacy" change={handleCheckBoxChange} label="Saber com quais entidades públicas e privadas meus dados são compartilhados" />
              <CheckboxLayout name="receiveInformation" change={handleCheckBoxChange} label="Revogar ou consentir concedido" />
            </div>
          </div>
          <div>

            <button 
              className="privacidadeForm-submit"
              tabIndex={0}
              type="submit"
              >
              <span>
                Enviar solicitação
              </span>
            </button>

          </div>
        </form>
        </>
      }
    </section>
  )
} 

export default PrivacidadeForm