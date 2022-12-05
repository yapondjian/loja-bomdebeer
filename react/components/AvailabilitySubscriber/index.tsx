import React, {useState} from 'react'
import { canUseDOM } from 'vtex.render-runtime'
import axios from 'axios'

function AvailabilitySubscriber() {
    const [email, setEmail] = useState('')
    //const [error, setError] = useState(false)
    const [success, setSuccess] = useState(false)
    let IdSku = 0

    if(canUseDOM){
        const skuId = window.location.href.slice(window.location.href.indexOf('skuId'))
        const skuIdValue = skuId.slice(skuId.indexOf('=') + 1)
        IdSku = parseInt(skuIdValue)
    }

    const handleSubmit = (e:any) =>{
        e.preventDefault();

        console.log(IdSku, "IdSku")
        if(email.length > 0 && email.search(/@/) > 0 && email.search(/.com/) > 0 && IdSku > 0){
            console.log("ANTES DO AXIOS", IdSku)
            axios.post('/api/dataentities/AP/documents', {email: email, skuId: IdSku})
            .then(() => setSuccess(true))
            .catch(err => console.log(err))
        }
    }

    const handleChange = (e:any) =>{
        setEmail(e.target.value)
    }

  return (
    <div className='availability-subscriber__container'>
        {success ? 
            <div>
                <h4 className='availability-subscriber__title-sucess'>Você foi adicionado à lista de espera</h4>
                <p className='availability-subscriber__text-sucess'>
                    Obrigado! Enviaremos um email lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean ac est blandit felis dignissim tempor. Cras sit amet lacus id ipsum varius maximus at.
                </p>
            </div>
            :
            <form onSubmit={handleSubmit}>
            <input className='availability-subscriber__input' placeholder='insira seu e-mail' type="email" onChange={handleChange} value={email}/>
            <button className='availability-subscriber__button' type="submit">AVISE-ME</button>
        </form>
        }
        
    </div>
  )
}

export default AvailabilitySubscriber