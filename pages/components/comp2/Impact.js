import Image from "next/image"; //Importing image component
import infoIcon from "../../../public/info_Icon.png"; //Importing info icon
import * as React from "react";

import styles from "../../../styles/components.module.css";

export default function Impact({ formData, setFormData }) {

  let text = "";
  if (
    formData?.hazard_type_value.impact
      .filter(
        (imp) =>
          imp.timing == formData?.hazard_radio_value || imp.timing == "all"
      )
      .map((filteredImp) => filteredImp.text) == ""
  ) {
    text = "No Template Available";
  } else {
    text = formData?.hazard_type_value.impact
      .filter(
        (imp) =>
          imp.timing == formData?.hazard_radio_value || imp.timing == "all"
      )
      .map((filteredImp) => filteredImp.text);
  }
  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
  };

  if (formData?.impact_edit_text == "" && formData?.impactLoadFlag) {

     setFormData({ ...formData, impact_edit_text: text });
     }
    
  const handleChange = (e) => { 
    setFormData({ ...formData, impact_edit_text: e.target.value, impactLoadFlag:false });
    console.log(e.target.value);
   };

  function charCount() {
    var text = formData?.message_from + " " + formData?.impact_edit_text;
    var charLength = text.length;
    return charLength;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:"2fr 1fr",
        gap: "4rem",
        marginTop: "3rem",
      }}>
      <div className="impactStatementHeading">
        <div className={styles.protectiveActionHeading}>
          <h6 style={messageStyle}>Edit to customize the recommended hazard impact statement</h6>
         {/*  <div className="tooltip" style={{ marginLeft: "20px" }}>
                <Image
                  alt="Information Icon"
                  style={{ width: "21px" }}
                  src={infoIcon}
                ></Image>
                <div className="tooltipText" >
                  What is the most important action people at greatest risk
                  should take to protect themselves
                </div>
              </div> */}
        </div>
        <div style={{color:"red",textalign:"left"}}>
                <label>Edit text below. Edit text between [brackets] if found.</label>
        </div>
         <div
            style={{
              width: "80%",
              height: "15rem",
              fontSize: ".85em",
              backgroundColor: "#F8F8F8",
              padding: "1.5rem",
              borderRadius: ".2rem",
              borderWidth:"1px",
              border:"none",
              borderLeft:"5px solid #34517F",
            }}>
        <textarea
          style={{
              backgroundColor: "#F8F8F8",
              width: "100%",
              height: "100%",
            }}
          name="postContent"
          value={formData?.impact_edit_text}
          onChange={handleChange}
          spellCheck="true"
        />
        <br></br>
        <br></br>
        {formData?.hazard_type_value.impact.map((imp) =>{
          if(imp.note !== 'null'){ 
          return <div key= "" className="tooltip" style={{ padding: "0px 0 0 10px", margin: " 10px 0 0 0" }}>
          <p style={{color:"red"}}>Note</p>
          <div className="tooltipText" style={{ left: "125%"}}>
            NOTE: {imp.note}
          </div>
        </div> ;}})}
          </div>  
          {/* added div */}
      </div>
      <div className="impactStatementPreview">
        <div
          textalign="center"
          style={{ display: "grid", justifyItems: "center" }}
        >
          <label
            text-align="center"
            style={{
              fontSize: "20px",
              marginBottom: "2rem",
            }}
          >
            Message preview:
          </label>
          <p
            type="text"
            rows={7}
            maxLength="550"
            className="masterText"
            style={{
              width: "485px",
              height: "218px",
              backgroundColor: "#E5E5E5",
              border: "none",
              padding: "1.5rem",
              borderRadius: ".5rem",
              boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
              fontSize: ".9em",
              height: "218px",
            }}
            spellCheck="true"
          >
            {formData?.message_from} {formData?.impact_edit_text}
          </p>
          <p style={{justifySelf:"center"}}>
            {charCount()}
            {` of 360 Characters Used`}
          </p>
        </div>
      </div>
    </div>
  );
}
