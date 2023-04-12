import * as React from "react";
// import Grid from "@mui/material/Grid";
import Button from "react-bootstrap/Button";
import Calendar from "react-calendar";
import TimePicker from "rc-time-picker";
import infoIcon from "../../../public/info_Icon.png";
import Image from "next/image";
import "rc-time-picker/assets/index.css";
import styles from "../../../styles/components.module.css";

export default function Expiration({ formData, setFormData }) {
  const mystyle = {
    color: "white",
    padding: "10px",
    background: "darkgray",
    fontFamily: "Arial",
    width: "500px",
  };
  const [time, setTime] = React.useState();
  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
    margin: "1rem",
  };
  const onChangeDate = (e) => {
    const newDate = new Date(e);
    setFormData({ ...formData, expiration_date: newDate ,final_text_edit:""});
  };
  const onChange = (e) => {
    setFormData({
      ...formData,
      expiration_time: e == null ? "" : e.format("LT"),final_text_edit:""
    });
    setTime(e == null ? "" : e.format("LT"));
  };

  const onClickPrimary = (e) => {
    setFormData({ ...formData, expiration_time: "", expiration_date: "" ,final_text_edit:""});
    setTime("");
  };
  function charCount() {
    var text =
      formData?.message_from +
      " " +
      formData?.impact_edit_text +
      " " +
      formData?.protective_actions_edit_text +
      ((formData?.expiration_date != "" || formData?.expiration_time != "") ? " til":"" )+
      (formData?.expiration_date != ""?" "+new Date(formData?.expiration_date).toLocaleDateString("en-US"):'') +
      (formData?.expiration_time != ""? " "+formData?.expiration_time:'');
    var charLength = text.length;
    return charLength;
  }

  return (
    <div className={styles.expirationMain}>
      <div style={{ marginTop: "1.5rem", display:"flex", flexDirection:"column", justifyItems:"center"}}>
        <div
          style={{
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
          }}
        >
          <h6 style={{ fontSize: "1.5rem", color: "#34517F" }}>
          Add a message expiration to the text of the message or click next &gt; to skip.
            <div className="tooltip" style={{ margin: "0 0 0 20px" }}>
              <Image alt="N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText" style={{ fontSize: ".7em" }}>
                NOTE: To include an Expiration in the text of the message, select the date and time information below. Select the Next arrow to Skip if
                expiration is not needed in the text of the message.
              </div>
            </div>
          </h6>
        </div>
        <div
          style={{
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
          }}
        >
          <Calendar
            style={{ borderRadius: "2rem" }}
            onChange={(e) => onChangeDate(e)}
            value={formData?.expiration_date}
          />
        </div>
        {/* <input type="time" id="time" value={formData?.expiration_time} onChange={(e)=>onChangeTime(e)} /> */}
        <div
          style={{
            display: "flex",
            width:"100%",
            flexDirection:"row",
            flexWrap:"wrap",
            justifyContent:"center",
            alignItems:"center",
            gap: "2rem",
            marginTop:"1rem"
          }}
        >
            
            <div style={{textAlign:"center", marginBottom:"10px"}}>
              <p>Selected Time: {time || " "}</p>
            </div>
            
          <div style={{display:"flex", flexDirection:"column"}}>
            <TimePicker
            style={{width:"150px", marginBottom:"1rem"}}
              placeholder="Select Time"
              use12Hours
              showSecond={null}
              focusOnOpen={true}
              format="hh:mm A"
              onChange={onChange}
            />
            <Button style={{fontSize:".9em", width:"150px" ,backgroundColor:"#34517F", padding:"5px 5px", borderRadius:".3rem" ,color:"white", fontWeight:"lighter"}} variant="primary" onClick={onClickPrimary}>
              Clear Date and Time
            </Button>{" "}
            
          </div>
        </div>

        <br></br>
      </div>

      <div
        className="msgPrev"
        style={{
          display: "grid",
          alignContent: "start",
          justifyItems: "center",
          marginTop: "3rem",
        }}
        textAlign="center"
      >
        <label>Message Preview: </label>
        <p
          className="masterText"
          type="text"
          rows={7}
          maxLength="550"
          style={{
            width: "inherit",
            fontSize: ".9em",
            height: "218px",
            backgroundColor: "#E5E5E5",
            border: "none",
            padding: "1.5rem",
            borderRadius: ".5rem",
            boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
          }}
          spellCheck="true"
        >
          {formData?.message_from} {formData?.impact_edit_text}{" "}
          {formData?.protective_actions_edit_text}{" "} {(formData?.expiration_date != "" || formData?.expiration_time != "")?"til ":null}
          {formData?.expiration_date != "" &&
            new Date(formData?.expiration_date).toLocaleDateString("en-US")} {formData?.expiration_time != "" && formData?.expiration_time}
        </p>
        <p align="right"> {charCount()} of 360 Characters Used</p>
      </div>
    </div>
  );
}
