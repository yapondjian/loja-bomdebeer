import React from "react"
import { OrderGroupContext } from 'vtex.order-placed'
// import './global.css'

const OrderConfirmationEbit = () => {
  const { useOrderGroup } = OrderGroupContext
  const orderGroup = useOrderGroup()
  // console.log('orderGroup ', orderGroup)
  // Variáveis que para os parametros da tag param
  // Switch para paytype baseado na doc do EBit
  // let payType;
  // switch (orderGroup.orders[0].paymentData[0].transactions[0].payments[0].paymentSystemName) {
  //   case 'Cartão de Crédito':
  //     payType = 5
  //     break;
  //   case 'Boleto Bancário':
  //     payType = 8
  //     break;
  //   case 'Outros':
  //     payType = 14
  //     break;
  //   case 'Cartão da Loja':
  //     payType = 24
  //     break;
  //   case 'Pagamento por Celular':
  //     payType = 25
  //     break;
  //   case 'Cartão de Débito / Débito em Conta':
  //     payType = 28
  //     break;
  //   case 'PIX':
  //     payType = 90
  //     break;
  //   default:
  //     break;
  // }
  const storeId = 108905;
  const transactionId = orderGroup.orders[0].orderId;
  const platform = 0;
  const zipCode = orderGroup.analyticsData[0].visitorAddressPostalCode;
  const parcels = orderGroup.analyticsData[0].transactionPaymentType[0].installments;
  const deliveryTax = orderGroup.orders[0].deliveryParcels[0].price;
  const deliveryTime = orderGroup.orders[0].deliveryParcels[0].shippingEstimate;
  const totalSpent =  orderGroup.orders[0].value;
  // const value = orderGroup.orders[0].items[0].price;
  // const quantity = orderGroup.orders[0].items[0].quantity;
  // const productName = orderGroup.orders[0].items[0].name;
  // const paymentType = orderGroup.orders[0].paymentData[0].transactions[0].payments[0].paymentSystem;
  // const sku = orderGroup.analyticsData[0].transactionProducts[0].sku;
  // const productCondition = 0;
  // const deliveryType = orderGroup.orders[0].deliveryParcels[0].selectedSla;
  // const mktSaleId = 0;
  // const ean = orderGroup.analyticsData[0].transactionProduct[0].ean;
  // const categoryl5 = orderGroup.analyticsData[0].transactionProduct[0].category;
  // const manufacturer = orderGroup.analyticsData[0].transactionProduct[0].brand;
  // const brand = orderGroup.analyticsData[0].transactionProduct[0].brand;
  // const subbrand = orderGroup.analyticsData[0].transactionProduct[0].brand;
  console.log('===== \n', storeId,'===== \n',transactionId,'===== \n',platform,'===== \n',zipCode,'===== \n',parcels ,'===== \n',deliveryTax ,'===== \n',deliveryTime, '===== \n',totalSpent);

  // const param = `
  // "storeId=${storeId}
  // &transactionId= ${transactionId}
  // &platform=${platform}
  // &zipCode=${zipCode}
  // &parcels= ${parcels}
  // &deliveryTax=${deliveryTax}
  // &deliveryTime=${deliveryTime}
  // &totalSpent=${totalSpent}
  // &value=${value}
  // &quantity=${quantity}
  // &productName=${productName}
  // &paymentType=${paymentType}
  // &sku=${sku}
  // &productCondition= ${productCondition}
  // &deliveryType=${deliveryType}
  // &mktSaleId= ${mktSaleId}
  // &ean=${ean}
  // &l5=${categoryl5}
  // &man=${manufacturer}
  // &brd=${brand}
  // &brds=${subbrand}"`;
  // console.log('param ===== \n',param);
  // return (
  //   <div>
  //     <div id="banner-ebit">
  //       <param id="ebitParam" value={param} />
  //       <a id="bannerEbit"></a>
  //       <script type="text/javascript" id="getSelo" src="https://imgs.ebit.com.br/ebitBR/selo-ebit/js/getSelo.js?108905&lightbox=true"></script>
  //     </div>
  //   </div>
  // )
  return <></>
};

export default OrderConfirmationEbit;
