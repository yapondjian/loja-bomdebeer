import React, { useState } from 'react';
import { useProduct } from 'vtex.product-context';
import { ProductContextState } from 'vtex.product-context/react/ProductTypes';
// import Accordion from './Accordion';

function AboutProduct() {
  const [isOpen] = useState(true)
  const productContext = useProduct() as ProductContextState;
  const productDescription = productContext?.product?.description
  const productProperties = productContext?.product?.properties

  // const blackArrow = '/arquivos/blackArrow.svg'
  // const icon = '/arquivos/info-garrafa.svg'

  // const handleAccordion = () => {
  //     setIsOpen(!isOpen)
  // }

  return (
    <div className='AboutProduct__container'>
      <div className='AboutProduct__wrapper'>
        {/* <div className='AboutProduct__title' onClick={() => handleAccordion()}> */}
        <h3 className='AboutProduct__title'>SOBRE O PRODUTO</h3>
        {/* <img style={isOpen ? {transform: 'rotate(180deg)'} : {transform: 'rotate(0deg)'}} src={blackArrow} alt="" /> */}
      </div>
      <div className='AboutProduct__text-description' style={isOpen ? { height: 'auto' } : { height: '0' }}>
        <p dangerouslySetInnerHTML={{ __html: productDescription as string }} />
        <div className='AboutProduct__seal-container'>
          {productProperties && productProperties.map((prop: any) => (
            <div className='AboutProduct__seal-item'>
              <div className='seal__icon'>
                <img src={`/arquivos/icon-about-${prop.name}.svg?v=32`} alt="" />
              </div>
              <div className="seal__specs">
                <p className='AboutProduct__seal-name'>{prop.name}</p>
                <p className='AboutProduct__seal-value'>{prop.values}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    //     {productProperties && productProperties.map((prop:any) => (
    //       <Accordion title={prop.name} value={prop.values} arrow={blackArrow} />
    //     ))}
    // </div>
  )
}

export default AboutProduct
