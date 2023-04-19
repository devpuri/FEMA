import * as React from "react";
import Grid from "@mui/material/Grid";
import Image from "next/image"; //Importing image component
import infoIcon from "../../../public/info_Icon.png";
import styles from "../../../styles/components.module.css";
var checked = [];
var option = "";
var text = [];
export default function ProtectiveAction({ formData, setFormData }) {
  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
  };

  const getData = () => {
    // setFormData({ ...formData, protective_actions_edit_text: ""});
    var data = [];
    text = [];
    checked = [];
    option = "";
    var i = 0;

    for (
      let t = 0;
      t < formData?.hazard_type_value.protectiveaction.length;
      t++
    ) {
      const c = formData?.hazard_type_value.protectiveaction[t];
      if (c.timing == formData?.hazard_radio_value || c.timing == "all") {
        data.push({ value: c.text, label: c.text, id: i++ ,Note: c.note });
        checked.push(false);
        text.push(null);
      }
    }
    if (data.length == 0) {
      data.push({
        value: "No Template Option Available",
        label: "No Template Option Available",
        id: -1,
        note: null,
      });
    }

    setIsChecked(checked);
    return data;
  };
  const [isChecked, setIsChecked] = React.useState([]);

  const [options, setOptions] = React.useState(getData);

  const [textField, setTextField] = React.useState([]);
  const [val, setvalue] = React.useState("");
  console.log(options);

  const handleChange = (e) => {
    if (checked[e.target.id] == true) {
      option = option.replace(text[e.target.id]+" ",'');
      text[e.target.id] = null;
    } else {
      text[e.target.id] = e.target.value;
      option = option + text[e.target.id]+" ";
    }
    checked[e.target.id] = !checked[e.target.id];
    setIsChecked(checked);
    setTextField(option);
    setFormData({ ...formData, protective_actions_edit_text: option ,final_text_edit:""});
    setvalue(option);
  };
  const handleChangeText = (e) => {
    setvalue(e.target.value);
    option = e.target.value;
    setFormData({ ...formData, protective_actions_edit_text: e.target.value,final_text_edit:"" });
  };
  function charCount() {
    var text =
      formData?.message_from + " " + formData?.impact_edit_text + " " + val;
    var charLength = text.length;
    return charLength;
  }
  return (
    <div>
      <div className={styles.protectiveActionMain}>
        <Grid>
          <div className={styles.protectiveActionHeading}>
            <h6 style={messageStyle}>
              What protective action(s) do you want to recommend?
              <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image
                  alt="Info icon"
                  style={{ width: "21px" }}
                  src={infoIcon}
                ></Image>
                <div className="tooltipText" 
                style= {{ fontSize: ".7em", 
                 width: "440px",
                 bottom: "100%",
                 left: "50%",
                  }}>
                  Select the protective action(s) people
                  should take to protect themselves. If 
                  different actions are relevant to different
                  populations, use the editing box to
                  identify who should take the action.  
                  Example: persons in the area should 
                  shelter in place; persons outside of 
                  the area should stay away.  Include 
                  the time when those actions should 
                  be completed. 
                </div>
                </div>
            </h6>
          </div>
              <div style={{marginBottom:"1rem", fontSize:"16px"}}>
                {options.map((number) => ((number.id != -1)?(
                  <div key= "">
                    <input
                      type="checkbox"
                      style={{margin:"0 .5rem .6rem 0"}}
                      id={number.id}
                      name={number.label}
                      value={number.value}
                      onChange={handleChange}
                    />
                    <label htmlFor={number.id}>{number.value}  
                    {number.Note != 'null'?<div className="tooltip" style={{margin:"0 .5rem 0 0"}}>
                  <p style={{color:"red"}}>Note</p>
                  <div className="tooltipText">
                    NOTE: {number.Note}
                  </div>
                </div>
                :''}

                    </label>
                  </div>):(<p key = "">{number.value}</p>)
                ))}
              </div>
              <div style={{color:"red",textalign:"center"}}>
                <label>Edit text below. Edit text between [brackets] if found.</label>
              </div>
              
              <div
               style={{
               width: "100%",
               marginTop: "1rem",
               height: "13rem",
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
                  value={val == ""?formData?.protective_actions_edit_text:val}
                  className="postContent"
                  onChange={handleChangeText}
                  spellCheck="true"
                />
              </div>
          <br></br>
          <br></br>
          {/* </div> */}
          
        </Grid>

        <div
          textalign="center"
          style={{ display: "grid", justifyItems: "center", alignContent:"start" }}
        >
          <label
            text-align="center"
            style={{
              fontSize: "20px",
              marginBottom: "2rem",
            }}
          >
            Message Preview:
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
            {formData?.message_from} {formData?.impact_edit_text} {val == ""?formData?.protective_actions_edit_text:val}
          </p>
          <p align="right"> {charCount()} of 360 Characters Used</p>
        </div>
      </div>
    </div>
  );
}
