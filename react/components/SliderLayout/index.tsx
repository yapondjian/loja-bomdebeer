import React from "react";
// import "./global.css"; // importado em styles/vtex.store-components.scss

interface SliderLayoutProps {
  blockClass: string;
  enableComponent: boolean;
  children: any;
}

const SliderLayout: StorefrontFunctionComponent<SliderLayoutProps> = ({blockClass, enableComponent = true, children}: any) => {
  return enableComponent && (
    <div className={blockClass ? `slider-layout-wrapper ${blockClass}` : "slider-layout-wrapper"}>
      { children }
    </div>
  );
};

SliderLayout.schema = {
  title: 'Slider Layout Container',
  type: 'object',
  properties: {
    enableComponent: {
      title: "Hide/Show Component",
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    }
  }
}

export default SliderLayout