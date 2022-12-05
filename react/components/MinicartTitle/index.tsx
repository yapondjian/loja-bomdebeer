import React from 'react'
import { useOrderForm } from 'vtex.order-manager/OrderForm'


function MinicartTitle() {

    const {orderForm} = useOrderForm()
    const {items} = orderForm

    console.log(items, 'items')
    const itemText = items.length > 1 ? 'itens' : 'item'

  return (
    <div className='minicart-title__container'>
      <h3 className='minicart-title__title'>Seu carrinho {items.length === 0 ? '' : `(${items.length} ${itemText})`}</h3>
    </div>
  )
}

export default MinicartTitle