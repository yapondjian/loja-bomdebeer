import React, { useEffect } from "react"

const CustomSideBarBolder: StorefrontFunctionComponent = () => {

    useEffect(() => {
        const urlSplit: any = window.location.href.split('/') || "";
        if (urlSplit != "") {
            const elementId = urlSplit.slice(-1).pop();
            const element: any = document.getElementById(elementId);
            element
        }
    }, [])

    return (
        <></>
    )
  };

  export default CustomSideBarBolder
