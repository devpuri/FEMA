import Grid from "@mui/material/Grid"; 
import * as React from "react"; //Importing the React library
import Image from "next/image"; //Importing image component
import infoIcon from "../../../public/info_Icon.png"; //Importing info icon
import styles from "../../../styles/components.module.css"; //Importing component styles



export default function Source({ formData, setFormData }){
    const data = "This is data from Child Component to the Parent Component."
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "300px"
    };
//sk-1 setting formdata/flow variables
const messageChange = (e) => {
  setFormData({ ...formData, message_from: e.currentTarget.value });

};


  return (
    <div>
        <div className={styles.sourceMaingrid}>
        <Grid className={styles.headingContainer} style={{ textAlign: "center" }}>
              
              <h6
                style={{
                  fontSize: "1.5rem",
                  color: "#34517F",
                }}
              >
                What is the name of the organization issuing the alert/warning?
              
                <div className="tooltip" style={{ marginLeft: "20px" }}>
                  <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
  
                  <div className="tooltipText" style={{fontSize:".7em"}}>
                    Select a familiar and trusted organization. If possible, spell out the name of the organization completely and avoid using an acronym.  You can eliminate unnecessary characters by just stating the name of the organization at the beginning of a message. For example, you do not have to begin a message by stating &apos;This is a message from...&apos;
                  </div>
                </div>
              </h6>
              <label style={{ fontWeight: "500", fontSize: "1.1rem" }}>
                <br></br>
                <br></br>
                <input placeholder="Enter Organization Name" className={styles.sourceSelect} onChange={messageChange} value={formData?.message_from}/>
              </label>
            </Grid>

          <div className={styles.previewContainer}  textalign="center">
              <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px", marginBottom: "2rem" }}>
                Message preview:{" "}
              </label>
              <div>
              <p
                type="text"
                rows={7}
                maxLength="180"
                className="full_height_Width"
                style={{
                  width: "485px",
                  height: "218px",
                  backgroundColor: "#E5E5E5",
                  border: "none",
                  padding: "1.5rem",
                  borderRadius: ".5rem",
                  boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
                }}
              >
                {formData?.message_from}
              </p>  
              <p style={{justifySelf:"center"}}> {formData?.message_from.length}{` of 360 Characters Used `} </p>
              </div>
            </div>
          </div>
      </div>
  );
}
