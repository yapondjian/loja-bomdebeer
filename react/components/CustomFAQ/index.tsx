import React, { useEffect } from "react";
import "./global.css";
// import {Helmet} from "react-helmet";

const CustomFAQ: StorefrontFunctionComponent = () => {

  useEffect(() => {
    const script = document.createElement('script');

    script.src = "https://guide-bdb.netlify.app/guide.js";
    script.async = true;

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    }
  }, [])

  return (
    <>
      <div id="guide-zendesk" style={{maxWidth: "1000px", width: "100%"}}></div>
    </>
  )
};

export default CustomFAQ