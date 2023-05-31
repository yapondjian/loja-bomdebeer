import React, { ReactElement } from "react";
import { FormattedCurrency } from "vtex.format-currency";
import { useProduct } from "vtex.product-context";
import { ProductContextState } from "vtex.product-context/react/ProductTypes";
import { useProfileContext } from "./CustomFuncionarioProvider";
import Installments from "./components/Installments/CustomInstallments";

export default function CustomProductPagePrice({ children }: { children: ReactElement }) {
  const { colaborador, loading } = useProfileContext()
  const { selectedItem, loadingItem } = useProduct() as ProductContextState

  if (loadingItem || loading) {
    return <div className="flex flex-column flex-start vtex-custom--loading-pdp-price">
      <span className="vtex-product-price-1-x-listPrice flex flex-row gap-2">
        <span className="vtex-product-price-1-x-listPriceValue strike">
          <span className="vtex-product-price-1-x-currencyContainer">
          </span>
        </span>
        <span className="vtex-product-price-1-x-savings vtex-product-price-1-x-savings--price-savings--pdp ml4">
          <span className="vtex-product-price-1-x-savingsPercentage vtex-product-price-1-x-savingsPercentage--price-savings">
          </span>
        </span>
      </span>

      <span className="vtex-product-price-1-x-sellingPrice">
        <span className="vtex-product-price-1-x-sellingPriceValue">
          <span className="vtex-product-price-1-x-currencyContainer">
          </span>
        </span>
      </span>
      <span className="vtex-product-price-1-x-installments vtex-product-price-1-x-installments--installments-container">
      </span>
    </div>
  }

  if (colaborador === false) {
    return <div className="flex flex-column flex-start">
      {children}
    </div>
  }

  if (selectedItem?.sellers.length) {
    return (
      <div className="flex flex-column flex-start vtex-custom-pdp-price">
        <span className="vtex-product-price-1-x-listPrice flex flex-row gap-2">
          <span className="vtex-product-price-1-x-listPriceValue strike">
            <span className="vtex-product-price-1-x-currencyContainer">
              <FormattedCurrency value={selectedItem?.sellers[0]?.commertialOffer?.Price} />
            </span>
          </span>
          <span className="vtex-product-price-1-x-savings vtex-product-price-1-x-savings--price-savings--pdp ml4">
            <span className="vtex-product-price-1-x-savingsPercentage vtex-product-price-1-x-savingsPercentage--price-savings">
              -10%
            </span>
          </span>
        </span>

        <span className="vtex-product-price-1-x-sellingPrice">
          <span className="vtex-product-price-1-x-sellingPriceValue">
            <span className="vtex-product-price-1-x-currencyContainer">
              <FormattedCurrency value={selectedItem?.sellers[0]?.commertialOffer?.Price * 0.90} />
            </span>
          </span>
        </span>
        <Installments />
      </div>
    )
  }

  return <span />
}
