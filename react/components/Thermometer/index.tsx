import React, { useEffect, useState } from "react";
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import { FormattedCurrency } from 'vtex.format-currency'

// import "./global.css"; // importado em styles/vtex.store-components.scss

interface ThermometerProps {
  enableComponent?: boolean,
  text?: string,
  minValue?: number
}

const Thermometer: StorefrontFunctionComponent<ThermometerProps> = ({
  enableComponent,
  text,
  minValue
}: any) => {
  const { orderForm }: any = useOrderForm()
  const [currentValue, setCurrentValue]: any = useState(0)
  const [progress, setProgress]: any = useState(0)

  const getTotal = (orderForm: any) => {
    let itemsTotal = 0

    orderForm?.items.forEach((item: any) => {
      if(!item.attachments.length ) {
        itemsTotal += item.sellingPrice
        console.warn('itemsTotal')
        console.log(itemsTotal)
      }
    })

    const total = itemsTotal ? itemsTotal / 100 : 0

    setCurrentValue(total)
  }

  const getProgress = () => {
    const newProgress = Math.min((currentValue * 100) / minValue, 100)
    setProgress(newProgress)
  }

  useEffect(() => {
    getProgress()
  }, [currentValue])

  useEffect(() => {
    const totalizer = orderForm?.totalizers

    if (totalizer.length > 0) {
      getTotal(orderForm)
    }
  }, [orderForm])

  return enableComponent && (
    <div className="thermometer">
      <div className="thermometer__content">
        <p className="thermometer__text">
          { text }
        </p>

        <div className="thermometer__progress progress">
          <span className="progress__current"><FormattedCurrency value={currentValue} /></span>
          <div className="progress__line">
            <span className="progress__status" style={{ width: `${progress}%` }}></span>
          </div>
          <span className="progress__total">R$ {minValue}</span>
        </div>
      </div>
    </div>
  )
};

Thermometer.defaultProps = {
  enableComponent: true,
  text: "ganhe um kit copos petra + boné personalizado A PARTIR DE R$ 380 EM COMPRAS *",
  minValue: 380
}

Thermometer.schema = {
  title: 'Thermometer',
  type: 'object',
  properties: {
    enableComponent: {
      title: "Hide/Show Component",
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    },
    text: {
      type: 'string',
      title: 'Text',
      default: 'ganhe um kit copos petra + boné personalizado A PARTIR DE R$ 380 EM COMPRAS *',
    },
    minValue: {
      title: 'Min Value',
      type: 'number',
      default: 380,
    }
  }
}

export default Thermometer
