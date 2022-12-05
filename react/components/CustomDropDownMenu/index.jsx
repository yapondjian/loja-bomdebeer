import React from "react";
// import "./global.css"
const CustomDropDownMenu = (props) =>{
    console.log('props', props)

    return (
        <section className="institucional-collapse-menu" >
            {
              props.content?.map((item, index) => {
                return (
                  <details key={index} className="institucional-collapse">
                    <summary className="institucional-title">
                      <div className="institucional-summary-container"> 
                        {item.title} 
                        <div>
                          <img src="/arquivos/arrow-down.png" alt="arrow" className="institucional-arrow-down"/>
                          <img src="/arquivos/arrow-up.png" alt="arrow" className="institucional-arrow-up"/>
                        </div>
                      </div>
                    </summary>
                    <div className="institucional-description-title">{item.subtitle}</div>
                    <div className="institucional-description-subtitle" dangerouslySetInnerHTML={{__html: item.paragraph}} />
                  </details>
                );

              })
            }
        </section>
    )
}


CustomDropDownMenu.schema = {
    title: 'Dropdown Items',
    type: 'object',
    properties: {
      enableComponent: {
        title: 'Hide/Show Component',
        type: 'boolean',
        description: 'hide/show (esconder e mostrar)',
        default: true
      },
      content: {
        title: "Items",
        type: "array",
        items: {
          title: "ADICIONAR",
          type: "object",
          properties: {
            __editorItemTitle: {
              title: "Nome do item",
              type: "string"
            },
            title: {
              title: "Título",
              type: "string",
              default: ""
            },
            subtitle: {
              title: "Subtítulo",
              type: "string",
              default: ""
            },
            paragraph: {
              title: "Paragraph",
              type: "string",
              default: ""
            },
          }
        }
      }
    }
  }

  export default CustomDropDownMenu