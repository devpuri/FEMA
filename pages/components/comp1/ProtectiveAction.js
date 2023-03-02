import * as React from "react";
import Grid from "@mui/material/Grid";
import { useState } from "react";
import Example from "./Example";
import { EditText, EditTextarea } from "react-edit-text";
import Image from "next/image"; //Importing image component
import infoIcon from "../../../public/info_Icon.png"; //Importing info icon
import styles from "../../../styles/components.module.css" //Importing component styles

export default function ProtectiveAction({ formData, setFormData }) {
  const mystyle = {
    color: "white",
    padding: "10px",
    background: "darkgray",
    fontFamily: "Arial",
    width: "300px",
  };

  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
    margin: "1rem",
  };

  return (
    <div>
      <div style={{marginTop:"3rem"}}>
        <div style={{display:"grid", gridTemplateColumns:"2fr 1fr", justifyContent:"space-between"}}>
        <div>
            <h6 style={{fontSize: '1.5rem', color: '#34517F', marginTop:"3rem"}}>Which protective action do you want to recommend?
            <div className="tooltip" style={{ marginLeft: "20px" }}>
            <Image alt="N/A" style={{ width: "21px" }} src={infoIcon}></Image>
            <div className="tooltipText">
                Select the most important action people at greatest risk should take
                to protect themselves
            </div>
            </div>
            </h6>
            <label>
                       <Example formData={formData} setFormData={setFormData}/>
                    </label>
            
        </div>
            <div >

            <div className={styles.previewContainer} textAlign="center">
                    <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px", marginBottom: "2rem" }}>
                        Message preview: 

                    </label>
                    <p className="masterText" 
                            
                            type="text"
                            rows={7}
                            maxLength='550'
                            placeholder="Start Building a messages with dropdowns"
                            style={{ width: "inherit", 
                            fontSize:".9em",
                            width: "485px",
                            height: "218px",
                            backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}

                        >
                          {formData.preview_message} {formData.hazard.protectiveaction[0].text}
                        </p>
                        <p style={{justifySelf:"end"}}>{formData.preview_message.length + formData.hazard.protectiveaction[0].text.length +1} {` of 90 Characters Used `} </p>
                </div>
               
            </div>
        </div>
        </div>
        </div>
    );
}
