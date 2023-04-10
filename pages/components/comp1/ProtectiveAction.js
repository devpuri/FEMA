import * as React from "react";
// import Example from "./Example";
import Image from "next/image"; //Importing image component
import infoIcon from "../../../public/info_Icon.png"; //Importing info icon
import styles from "../../../styles/components.module.css"; //Importing component styles

export default function ProtectiveAction({ formData, setFormData }) {
  const mystyle = {
    color: "white",
    padding: "10px",
    background: "darkgray",
    fontFamily: "Arial",
    width: "300px",
  };

  if (formData?.protective_actions_edittext == "" && formData?.protectiveLoadFlag) {

    setFormData({
     ...formData,
    protective_actions_edittext: formData?.hazard.protectiveaction[0].text, final_text_edit:"",
     });
    }

    const handleChange = (e) => {
      setFormData({
      ...formData,
      protective_actions_edittext: e.currentTarget.value, protectiveLoadFlag:false,final_text_edit:"",
       });
    };

  return (
    <div>
      <div style={{ marginTop: "3rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h6
              style={{
                fontSize: "1.5rem",
                color: "#34517F",
                margin: "3rem 0 1rem 0",
              }}
            >
              Edit to customize the recommended protective action.
              <div className="tooltip" style={{ marginLeft: "20px" }}>
                <Image
                  alt="Info icon"
                  style={{ width: "21px" }}
                  src={infoIcon}
                ></Image>
                <div className="tooltipText" style={{ fontSize: ".7em" }}>
                  What is the most important action people at greatest risk
                  should take to protect themselves
                </div>
              </div>
            </h6>
            {/* <label>
                       <Example formData={formData} setFormData={setFormData}/>
                    </label> */}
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
              value={formData?.protective_actions_edittext}
              onChange={handleChange}
              spellCheck="true"
            />
            
            </div>
            <br></br>
        {formData?.hazard.protectiveaction[0].note !== 'null'?(<div className="tooltip" style={{ padding: "0px 0 0 10px", margin: " 10px 0 0 0" }}>
                  <p style={{color:"red"}}>Note</p>
                  <div className="tooltipText" style={{ left: "125%"}}>
                    NOTE: {formData?.hazard.protectiveaction[0].note}
                  </div>
                </div>)
                :''}
          </div>
          <div>
            <div className={styles.previewContainer} textAlign="center">
              <label
                className={styles.messagePrev}
                text-align="center"
                style={{ fontSize: "20px", marginBottom: "2rem" }}
              >
                Message preview:
              </label>
              <p
                className="masterText"
                type="text"
                rows={7}
                maxLength="550"
                style={{
                  width: "inherit",
                  fontSize: ".9em",
                  width: "485px",
                  height: "218px",
                  backgroundColor: "#E5E5E5",
                  border: "none",
                  padding: "1.5rem",
                  borderRadius: ".5rem",
                  boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
                }}
              >
                {formData?.preview_message}{" "}
                {formData?.protective_actions_edittext}
              </p>
              <p style={{ justifySelf: "center" }}>
                {formData?.preview_message.length +
                  formData?.protective_actions_edittext.length +
                  1}{" "}
                {` of 90 Characters Used `}{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
