import React from 'react'
import { defineMessages } from 'react-intl'
import { useProduct } from 'vtex.product-context'

import {
  pickMaxInstallmentsOption,
  pickMaxInstallmentsOptionWithoutInterest,
} from './pickInstallments'

const messages = defineMessages({
  title: {
    id: 'admin/installments.title',
  },
  description: {
    id: 'admin/installments.description',
  },
  default: {
    id: 'store/installments.default',
  },
})

import { FormattedCurrency } from 'vtex.format-currency'
import { ProductTypes } from 'vtex.product-context'

export function getDefaultSeller(sellers?: ProductTypes.Seller[]) {
  if (!sellers || sellers.length === 0) {
    return
  }

  const defaultSeller = sellers.find(seller => seller.sellerDefault)

  if (!defaultSeller) {
    return sellers[0]
  }

  return defaultSeller
}

interface Props {
  message?: string
  markers?: string[]
  installmentsCriteria?: 'max-quantity' | 'max-quantity-without-interest'
  installmentOptionsFilter?: {
    paymentSystemName?: string
    installmentsQuantity?: number
  }
  /** Used to override default CSS handles */
  classes?: any
}

function Installments({
  installmentsCriteria = 'max-quantity',
  installmentOptionsFilter,
}: Props) {
  const productContextValue = useProduct()
  const seller = getDefaultSeller(productContextValue?.selectedItem?.sellers)

  const commercialOffer = seller?.commertialOffer

  if (
    !commercialOffer?.Installments ||
    commercialOffer?.Installments?.length === 0
  ) {
    return null
  }

  let [installmentsOption] = commercialOffer.Installments

  switch (installmentsCriteria) {
    case 'max-quantity-without-interest': {
      installmentsOption = pickMaxInstallmentsOptionWithoutInterest(
        commercialOffer.Installments,
        installmentOptionsFilter
      )

      break
    }

    default: {
      installmentsOption = pickMaxInstallmentsOption(
        commercialOffer.Installments,
        installmentOptionsFilter
      )

      break
    }
  }

  return (
    <span className="vtex-product-price-1-x-installments vtex-product-price-1-x-installments--installments-container">
      ou{" "}
      <span className="vtex-product-price-1-x-installmentsNumber vtex-product-price-1-x-installmentsNumber--installments-container vtex-product-price-1-x-installmentsNumber--1 vtex-product-price-1-x-installmentsNumber--installments-container--1">
        {installmentsOption.NumberOfInstallments}
      </span>
      x de R$
      <span className="vtex-product-price-1-x-installmentValue vtex-product-price-1-x-installmentValue--installments-container">
        <span className="vtex-product-price-1-x-currencyContainer vtex-product-price-1-x-currencyContainer--installments-container">
          <FormattedCurrency value={installmentsOption.Value * 0.90} />
        </span>
      </span>{" "}
      sem juros
    </span>

  )
}

Installments.schema = {
  title: messages.title.id,
}

export default Installments
