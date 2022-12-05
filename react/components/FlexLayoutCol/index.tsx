import React from "react";
// import "./global.css"; // importado em styles/vtex.store-components.scss

interface FlexLayoutColProps {
  enableComponent: boolean;
  blockClass: string;
  alignItems: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  children: any;
}

const FlexLayoutCol: StorefrontFunctionComponent<FlexLayoutColProps> = ({
  blockClass, 
  enableComponent = true, 
  alignItems = 'flex-start',
  children
}: any) => {

  return enableComponent && (
      <div className={blockClass ? `flex-layout-col-wrapper ${blockClass}` : "flex-layout-col-wrapper"}
        style={{alignItems}}
      >
        { children }
      </div>
  );
};

FlexLayoutCol.schema = {
  title: 'Flex Layout Col',
  type: 'object',
  properties: {
    enableComponent: {
      title: "Hide/Show Component",
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    },
    alignItems: {
      title: 'Align position content',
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

export default FlexLayoutCol