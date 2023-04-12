import Grid from '@mui/material/Grid'; 
import * as React from 'react'; //Importing the React library
import Image from 'next/image' //Importing image component
import infoIcon from '../../../public/info_Icon.png' //Importing info icon
import styles from "../../../styles/components.module.css" //Importing component styles

export default function Source({ formData, setFormData }) {

  //sk-1 onchange event of source
  const messageChange = (e) => {
    setFormData({ ...formData, message_from: e.currentTarget.value,preview_message :e.currentTarget.value  });
   // setFormData({ ...formData, preview_message:formData?.message_from});

  };

  return (
    <div>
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
          <div className={styles.previewContainer}>
            <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px", marginBottom: "2rem" }}>
              Message Preview:{" "}
            </label>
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
              >{formData?.preview_message}
              </p>
              <p style={{justifySelf:"left"}}>{formData?.preview_message.length} {` of 90 Characters Used `} </p>
          </div>
      </div>
     </div>
    </div>
  );
}
