import React from "react";

const CheckboxLayout = (props) => {
    return (

        <div className="privacidadeForm-checkbox">
            <input 
                onChange={props.change}
                name={props.name}
                type="checkbox" 
                required={false}
                className="privacidadeForm-checkbox"
            />

            <label className="privacidadeForm-label-checkbox">
                {props.label}
            </label>
        </div>
       
    )
}

export default CheckboxLayout;