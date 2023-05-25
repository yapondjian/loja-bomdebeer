import React from "react"
import { useProfileContext } from "./CustomFuncionarioProvider"

export default function CustomProductDiscountBadge({ children }: { children: React.ReactElement }) {

  const { colaborador } = useProfileContext()

  if (!colaborador) {
    return children
  }

  return (
    <span className="vtex-product-price-1-x-savings vtex-product-price-1-x-savings--price-savings">
      <span className="vtex-product-price-1-x-savingsPercentage vtex-product-price-1-x-savingsPercentage--price-savings">
        -10%
      </span>
    </span>

  )
}
