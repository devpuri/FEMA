import * as React from "react";
import { useState } from "react";
import { useEffect } from "react";

import styles from "../../../styles/components.module.css";

export default function Impact({ formData, setFormData }){
  let text ='';
  if(formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (filteredImp.text )) == ''){
    text ='No Template Available';
  }else{
    text = formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (filteredImp.text ));
  }

  return (
    <div>
      
      <div className={styles.protectiveActionHeading}>
      <h1> Impact page</h1>
      </div>
        {formData.hazard_type_value.impact
          .filter(
            (imp) =>
              imp.timing == formData.hazard_radio_value || imp.timing == "all"
          )
          .map((filteredImp) => (
            <li>{filteredImp.text}</li>
          ))}
    </div>
  );
}
