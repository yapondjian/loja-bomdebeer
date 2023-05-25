import React from 'react';
import { useProduct } from 'vtex.product-context';

interface ProductSpecificationsProps {
  children: any
}

const ProductSpecifications: StorefrontFunctionComponent<ProductSpecificationsProps> = ({
}: any) => {
  const productContext = useProduct() as any;
  const properties = productContext.product.properties;
  const skuSpecifications = productContext.product?.skuSpecifications

  const propArray = properties.filter((props: any) => props.name !== "Cerveja Premiada" && props.name !== "Premiações")

  const estilo = properties.filter((props: any) => props.name == "Estilo")[0]?.values?.[0]
  const familia = properties.filter((props: any) => props.name == "Família")[0]?.values?.[0]
  const amargor = properties.filter((props: any) => props.name == "Amargor")[0]?.values?.[0]
  const teorAlcoolico = properties.filter((props: any) => props.name == "Teor Alcoólico")[0]?.values?.[0]

  let showBeerSpecs = estilo || familia || amargor || teorAlcoolico

  let haveSize = true
  if (skuSpecifications) {
    skuSpecifications.find((spec: any) => spec.field.name === "Tamanho" ? haveSize = false : haveSize = true)
  }

  return (
    <div className={haveSize && propArray.length > 0 ? 'ProductSpecifications__container' : ''} style={{ display: showBeerSpecs ? "" : "none" }}>

      <div className="icons-container">
        <div className="border-icons"></div>

        <div className="icon-estilo product-spec-item" style={{ display: estilo ? "" : "none" }}>
          <div className="container-img">
            <img src="/arquivos/icon-estilo.png" alt="" />
          </div>
          <span className="product-spec-name">Estilo</span>
          <span className="product-spec-info">{estilo}</span>
        </div>

        <div className="icon-amargor product-spec-item" style={{ display: amargor ? "" : "none" }}>
          <div className="container-img">
            <img src="/arquivos/icon-ibu.png" alt="" />
          </div>
          <span className="product-spec-name">IBU</span>
          <span className="product-spec-info">{amargor}</span>
        </div>

        <div className="icon-teorAlcoolico product-spec-item" style={{ display: teorAlcoolico ? "" : "none" }}>
          <div className="container-img">
            <img src="/arquivos/icon-teor.png" alt="" />
          </div>
          <span className="product-spec-name">Teor Alcoólico</span>
          <span className="product-spec-info">{teorAlcoolico}</span>
        </div>

        <div className="icon-familia product-spec-item" style={{ display: familia ? "" : "none" }}>
          <div className="container-img">
            <img src="/arquivos/info-garrafa.svg" alt="" />
          </div>
          <span className="product-spec-name">Família</span>
          <span className="product-spec-info">{familia}</span>
        </div>
      </div>
    </div>
  )
}

export default ProductSpecifications
