import * as React from "react";

import styles from "../../../styles/components.module.css";

export default function Impact({ formData, setFormData }) {
  let text = "";
  if (
    formData.hazard_type_value.impact
      .filter(
        (imp) =>
          imp.timing == formData.hazard_radio_value || imp.timing == "all"
      )
      .map((filteredImp) => filteredImp.text) == ""
  ) {
    text = "No Template Available";
  } else {
    text = formData.hazard_type_value.impact
      .filter(
        (imp) =>
          imp.timing == formData.hazard_radio_value || imp.timing == "all"
      )
      .map((filteredImp) => filteredImp.text);
  }
  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
    margin: "1rem",
  };

  if (formData.impact_edit_text == "") {
    formData.impact_edit_text = text;
  }
  const handleChange = (e) => {
    setFormData({ ...formData, impact_edit_text: e.currentTarget.value });
    console.log(formData);
  };

  function charCount() {
    var text = formData.message_from + " " + formData.impact_edit_text;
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
      }}
    >
      <div className="impactStatementHeading">
        <div className={styles.protectiveActionHeading}>
          <h6 style={messageStyle}> Impact page</h6>
        </div>
        <textarea
          style={{width:"100%", marginLeft: "1rem", height:"100%",}}
          name="postContent"
          value={formData.impact_edit_text}
          onChange={handleChange}
        />
        <br></br>
        {formData.hazard_type_value.impact[0].note !== 'null'?(<div className="tooltip" style={{ padding: "0px 0 0 10px", margin: " 10px 0 0 0" }}>
                  <p style={{color:"red"}}>Note</p>
                  <div className="tooltipText">
                    NOTE: {formData.hazard_type_value.impact[0].note}
                  </div>
                </div>)
                :''}
      </div>
      <div className="impactStatementPreview">
        <div
          textAlign="center"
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
            {formData.message_from} {formData.impact_edit_text}
          </p>
          <p align="right">
            {charCount()}
            {` of 360 Charachter Used`}
          </p>
        </div>
      </div>
    </div>
  );
}
