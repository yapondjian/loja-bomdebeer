import React, {useState} from 'react'

interface AccordionProps {
    title: string
    value: string
    arrow: string
}

function Accordion({title, value, arrow}: AccordionProps) {
    const [isOpen, setIsOpen] = useState(false)
  
    return (
    <div className='AboutProduct__wrapper'>
        <div className='AboutProduct__title' onClick={() => setIsOpen(!isOpen)}>
            <h3>{title}</h3>
            <img style={isOpen ? {transform: 'rotate(180deg)'} : {transform: 'rotate(0deg)'}} src={arrow} alt="" />
        </div>
        <div className='AboutProduct__text-description' style={isOpen ? {height: 'auto'} : {height: '0'}}>
             <p className='AboutProduct__text' dangerouslySetInnerHTML={{ __html: value }}/>
        </div>
    </div>
  )
}

export default Accordion