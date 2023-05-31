import React  from "react"
import { useEffect } from "react";
import { OrderGroupContext } from 'vtex.order-placed'
import './global.css'

const OrderConfirmationEbit = () => {
  const { useOrderGroup } = OrderGroupContext
  const orderGroup = useOrderGroup()
  // Variáveis que para os parametros da tag param
  // Switch para paytype baseado na doc do EBit
  let payType;
  switch (orderGroup.analyticsData[0].transactionPaymentType[0].paymentSystemName) {
    case 'Cartão de Crédito':
      payType = 5
      break;
    case 'Boleto Bancário':
      payType = 8
      break;
    case 'Outros':
      payType = 14
      break;
    case 'Cartão da Loja':
      payType = 24
      break;
    case 'Pagamento por Celular':
      payType = 25
      break;
    case 'Cartão de Débito / Débito em Conta':
      payType = 28
      break;
    case 'PIX':
      payType = 90
      break;
    default:
      break;
  }
  // Valores que são aceitos no Ebit referente a entrega, os demais valores precisam ser acrescentados no switch
  // 1 (Entrega comum)
  // 2 (Entrega expressa)
  // 3 (Retira em Loja)
  // 4 (Retira em Outro ponto de venda)
  // 5 (Entrega agendada)
  // 6 (Outros)
  let delType;
  switch (orderGroup.orders[0].deliveryParcels[0].selectedSla) {
    case 'Normal':
      delType = 'Entrega comum'
      break;
    default:
      break;
  }
  const storeId = 108905;
  const transactionId = orderGroup.orders[0].orderId;
  const platform = 0;
  const zipCode = orderGroup.analyticsData[0].visitorAddressPostalCode;
  const parcels = orderGroup.analyticsData[0].transactionPaymentType[0].installments;
  const deliveryTax = orderGroup.orders[0].deliveryParcels[0].price;
  const deliveryTime = orderGroup.orders[0].deliveryParcels[0].shippingEstimate;
  const totalSpent =  orderGroup.orders[0].value;
  const value = orderGroup.orders[0].items[0].price;
  const quantity = orderGroup.orders[0].items[0].quantity;
  const productName = orderGroup.orders[0].items[0].name;
  const paymentType = payType;
  const sku = orderGroup.analyticsData[0].transactionProducts[0].sku;
  const productCondition = 0;
  const deliveryType = delType;
  const mktSaleId = 0;
  const ean = orderGroup.analyticsData[0].transactionProducts[0].ean;
  const categoryl5 = orderGroup.analyticsData[0].transactionProducts[0].category;
  const manufacturer = orderGroup.analyticsData[0].transactionProducts[0].brand;
  const brand = orderGroup.analyticsData[0].transactionProducts[0].brand;
  const subbrand = orderGroup.analyticsData[0].transactionProducts[0].brand;
  const param = `
  storeId=${storeId}
  &transactionId= ${transactionId.toString()}
  &platform=${platform}
  &zipCode=${zipCode.replace('-','').toString()}
  &parcels= ${parcels}
  &deliveryTax=${deliveryTax.toFixed(2)}
  &deliveryTime=${deliveryTime.replace('bd', '')}
  &totalSpent=${totalSpent.toFixed(2)}
  &value=${value.toFixed(2)}
  &quantity=${quantity}
  &productName=${productName}
  &paymentType=${paymentType}
  &sku=${sku.toString()}
  &productCondition= ${productCondition}
  &deliveryType=${deliveryType?.toString()}
  &mktSaleId= ${mktSaleId.toString()}
  &ean=${ean.toString()}
  &l5=${categoryl5.toString()}
  &man=${manufacturer.toString()}
  &brd=${brand.toString()}
  &brds=${subbrand.toString()}`;
  // console.log('param ===== \n',param);
  useEffect(() => {
    const script = document.createElement('script');
    script.type = "text/javascript";
    script.id = "getSelo";
    script.src = "https://imgs.ebit.com.br/ebitBR/selo-ebit/js/getSelo.js?108905&lightbox=true"
    script.async = true;
    document.body.appendChild(script);
    return () =>{
      document.body.removeChild(script);
    }
  }, []);

  return (
    <div>
      <div id="banner-ebit">
        <param id="ebitParam" value={param} />
        <a id="bannerEbit"></a>
      </div>
    </div>
  )
};

export default OrderConfirmationEbit;
