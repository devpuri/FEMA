

import * as React from 'react';
import { useState } from 'react';
import  {  useEffect } from "react";


export default function Impact({ formData, setFormData }){
  let text ='';
  if(formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (filteredImp.text )) == ''){
    text ='No Template Available';
  }else{
    text = formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (filteredImp.text ));
  }

  /*{formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (
    <li>
    {filteredImp.text}
  </li>
))
}*/
  return (
      <div>
      <h1> Impact page
      </h1>
        {text}
      </div>
  );
}