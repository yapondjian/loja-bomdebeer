import React, {useEffect, useState} from 'react'
import { useProduct } from 'vtex.product-context'
import { useOrderItems } from 'vtex.order-items/OrderItems'

const BuyTogether = () => {
    const { addItems } = useOrderItems()
    const [display, setDisplay] = useState(false);
    const [products, setProducts] = useState([]);
    const [priceTotal, setPriceTotal] = useState(0);
    const [priceInstalment, setPriceInstalment] = useState(0);
    const [productsBuy, setProductsBuy] = useState([]);
    const productContext = useProduct();
    const productsArray:any = []
    const product = productContext?.product;
    const { productId, items } = product;
    const giftImage = '/arquivos/gift-product.png'

    const isAvailable = items[0].sellers[0].commertialOffer.
        AvailableQuantity > 0 ? true : false;

    // console.log(items, 'items');

    if(!isAvailable) {
        return null;
    }

    const numberToCurrent = (price:any) => new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 2,
    }).format(price)
    
    const addToCart = () => {
        addItems(products)
    }

    useEffect(() => {
        async function fetchProduct() {
            productsArray.push(product);
            const response = await fetch(`/api/catalog_system/pub/products/crossselling/showtogether/${productId}`);
            const data = await response.json();


            if(data.length > 0 && data[0].items[0].sellers[0].commertialOffer.
                AvailableQuantity > 0) {
                productsArray.push(data[0]);
                console.log(productsArray, 'showTogether');

                setProductsBuy(productsArray);
                const mapProduct = productsArray.map((product:any) => {
                    const sku = product.items[0]
                    const seller = sku.sellers[0]
    
                    return {
                        additionalInfo: {
                          brandName: product.brand,
                          __typename: 'ItemAdditionalInfo',
                        },
                        availability: seller.commertialOffer.AvailableQuantity > 0 ? true : false,
                        id: sku.itemId,
                        imageUrls: {
                          at1x: sku.images[0].imageUrl,
                          __typename: 'ImageUrls',
                        },
                        listPrice: seller.commertialOffer.ListPrice,
                        measurementUnit: sku.measurementUnit,
                        name: product.productName,
                        price: seller.commertialOffer.Price,
                        productId: product.productId,
                        quantity: 1,
                        seller: seller.sellerId,
                        sellingPrice: seller.commertialOffer.Price,
                        skuName: sku.nameComplete,
                        unitMultiplier: sku.unitMultiplier,
                        uniqueId: sku.itemId,
                        isGift: false,
                        __typename: 'item',
                    }
                });
                setProducts(mapProduct);
                setDisplay(true);
            }
        }
        fetchProduct();
    }, [productId])

    useEffect(() => {

        const totalPrice = products.reduce((totalPrice:any, product:any) => { return totalPrice += product.sellingPrice },0)        
        setPriceTotal(totalPrice);    

    }, [products])

    useEffect(() => {

        const instalmentPrice = priceTotal / maxInstallment;
        setPriceInstalment(instalmentPrice)

    }, [priceTotal])

    console.log("productsArray", productsBuy, productsArray)

    let maxInstallment1 = 0
    let maxInstallment2 = 0

    if(productsBuy){
        productsBuy.map((product:any, index:number) => {
            //console.log(product.items[0].sellers[0].commertialOffer.Installments, "installment")
            const installment = product.items[0].sellers[0].commertialOffer.Installments
            

            if(index === 0){
                installment.find((installment:any) => installment.NumberOfInstallments > maxInstallment1 ? maxInstallment1 = installment.NumberOfInstallments : null)
            }

            if(index === 1){
                installment.find((installment:any) => installment.NumberOfInstallments > maxInstallment2 ? maxInstallment2 = installment.NumberOfInstallments : null)
            }
            console.log(maxInstallment1, maxInstallment2, "maxInstallment")
        })
    }

    const maxInstallment = maxInstallment1 > maxInstallment2 ? maxInstallment1 : maxInstallment2

    return (
        <>
            { display && (
                <div className="buyTogether">
                    <div className="buyTogether-container">
                        <h3 className="buyTogether-title">Compre Junto</h3>
                        <div className="buyTogether-content">
                            <ul className="buyTogether-products">
                                {products.map((product:any, index:number) => {
                                    let icon = '';

                                    if(index === 0){
                                        icon = '+'
                                    }else{
                                        icon = '='
                                    }
                                    
                                    return(
                                        <>
                                        <li className="buyTogether-product">
                                            <div className="buyTogether-product-media">
                                                <img src={product.imageUrls.at1x}  width="200" alt="" className="buyTogether-product-image" />
                                            </div>
                                            <div className="buyTogether-product-info">
                                                <h3 className="buyTogether-product-name">{product.name}</h3>
                                                <p className="buyTogether-product-value">R$ {product.sellingPrice}</p>
                                            </div> 
                                        </li>
                                        <li className='buyTogether-icon'>{icon}</li>
                                        </>
                                        
                                    )
                            })}
                                <li className='buyTogether-button-container'>
                                    <div className="buyTogether-footer">
                                    <img src={giftImage} alt="" />
                                    <span className="buyTogether-footer-title">LEVE OS 2 PRODUTOS</span>
                                    <div className="buyTogether-summary">
                                        <span className="buyTogether-price"><strong>{numberToCurrent(priceTotal)}</strong></span>
                                        <span className="buyTogether-instalments">ou {maxInstallment}x de {numberToCurrent(priceInstalment)} sem juros</span>
                                    </div>
                                    <div className="buyTogether-actions">
                                        <button className="buyTogether-buy-button" onClick={addToCart}>Comprar Junto</button>
                                    </div>
                                </div>
                                </li>
                            </ul>
                            
                        </div>
                    </div>
                </div>
            )}
        </>
            
    )
}

export default BuyTogether
