import React from "react";
// import "./global.css"; // importado em styles/vtex.store-components.scss

interface FlexLayoutRowProps {
  enableComponent: boolean;
  blockClass: string;
  justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  children: any;
}


const FlexLayoutRow: StorefrontFunctionComponent<FlexLayoutRowProps> = ({
  
  blockClass, 
  enableComponent = true, 
  justifyContent = 'flex-start',
  children
}: any) => {

  return enableComponent && (
      <div 
        className={blockClass ? `flex-layout-row-wrapper ${blockClass}` : "flex-layout-row-wrapper"}
        style={{justifyContent}}
      >
        { children }
      </div>
  );
};

FlexLayoutRow.schema = {
  title: 'Flex Layout Row',
  type: 'object',
  properties: {
    enableComponent: {
      title: 'Hide/Show Component',
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    },
    justifyContent: {
      title: 'Justify position content',
      type: 'string',
      enum: [
        'flex-start', 
        'center', 
        'flex-end', 
        'space-between', 
        'space-around'
      ],
      default: 'flex-start'
    }
  }
}

export default FlexLayoutRow