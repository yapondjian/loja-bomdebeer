import React from 'react'
import { useProduct } from 'vtex.product-context'

const ShelfProductSpecifications: StorefrontFunctionComponent = () => {
  const productContext = useProduct();
  const product = productContext?.product
  const productSpecificationAmargor = product?.properties?.find((item: any) => item.name == "Amargor")
  const clusterHighlightsNovidade = product?.clusterHighlights?.find((item: any) => item.name == "NOVIDADE")

  return (
    <div className="shelf-product-specifications">
      {productSpecificationAmargor && 
        (<div className="shelf-product-specifications__item shelf-product-specifications__item--amargor">
          {productSpecificationAmargor.values}
        </div>)
      }
      {clusterHighlightsNovidade && 
        (<div className="shelf-product-specifications__item shelf-product-specifications__item--novidade">
          {clusterHighlightsNovidade.name}
        </div>)
      }
    </div>
  )
}

export default ShelfProductSpecifications