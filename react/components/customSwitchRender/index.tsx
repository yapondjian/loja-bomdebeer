/* eslint-disable import/no-nodejs-modules */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react'
// @ts-ignore
// eslint-disable-next-line no-restricted-imports

const customSwitchRender: StorefrontFunctionComponent = (props: any) => {
  // eslint-disable-next-line no-console
  const { children, active } = props
  return <> {active ? children : ''}</>
}

customSwitchRender.schema = {
  title: 'On/Off Component',
  description: 'Descrição',
  type: 'object',
  properties: {
    active: {
      title: 'Ativo',
      description: 'on/off',
      type: 'boolean',
      default: true,
    },
  },
}

export default customSwitchRender
