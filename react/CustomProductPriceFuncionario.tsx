import React, { Fragment } from "react"
import { FormattedCurrency } from 'vtex.format-currency'
import { ProductSummaryContext } from 'vtex.product-summary-context'
import { useProfileContext } from "./CustomFuncionarioProvider"

export default function CustomProductPriceFuncionario({ children }: { children: React.ReactElement }) {

  const { colaborador } = useProfileContext()

  const { product } = ProductSummaryContext.useProductSummary()

  if (!colaborador) {
    return children
  }

  const finalPrice = product.sku.seller.commertialOffer.Price * 0.90

  return (
    <Fragment>
      <span className="vtex-product-price-1-x-listPrice">
        <span className="vtex-product-price-1-x-listPriceValue strike">
          <span className="vtex-product-price-1-x-currencyContainer">
            <FormattedCurrency value={product.sku.seller.commertialOffer.Price} />
          </span>
        </span>
      </span>

      <span className="vtex-product-price-1-x-sellingPrice">
        <span className="vtex-product-price-1-x-sellingPriceValue">
          <span className="vtex-product-price-1-x-currencyContainer">
            <FormattedCurrency value={finalPrice} />
          </span>
        </span>
      </span>
    </Fragment>
  )
}
