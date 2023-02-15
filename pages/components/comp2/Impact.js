

import * as React from 'react';
import { useState } from 'react';
import  {  useEffect } from "react";


export default function Impact({ formData, setFormData }){
  return (
      <div>
      <h1> Impact page
      </h1>
      {formData.hazard_type_value.impact.filter(imp => (imp.timing == formData.hazard_radio_value || imp.timing =='all')).map(filteredImp => (
        <li>
          {filteredImp.text}
        </li>
      ))}
      </div>
  );
}