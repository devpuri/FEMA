import * as React from "react";

import iPhone from "../../../public/Iphone.png";
import Image from "next/image";
import infoIcon from "../../../public/info_Icon.png";

import { withAuthenticator } from "@aws-amplify/ui-react";
import { useState, useRef } from "react";
/* import { API, Storage } from "aws-amplify";
import { useRouter } from "next/router";
import { v4 as uuid } from "uuid";
import { createMessage } from "../../../src/graphql/mutations"; */
import styles from "../../../styles/Edit.module.css";
// import dynamic from "next/dynamic";



const initialState = { state: "" };

function Edit({ formData, setFormData }) {
  var text ="";
  var space = " ";
  if(formData?.final_text_edit == ""){
    text =
    formData?.preview_message +
    " " +
    formData?.protective_actions_edittext +
    
    ((formData.expiration_date != "" || formData.expiration_time != "") ? " til":"" )+
    (formData?.expiration_date != ""?" "+new Date(formData?.expiration_date).toLocaleDateString("en-US"):'') +
    (formData?.expiration_time != ""? " "+formData?.expiration_time:'');
    setFormData({ ...formData, final_text_edit: text });
    /* console.log('preview_message',formData?.preview_message)
    console.log('protective_actions_edittext',formData?.protective_actions_edittext)
    console.log('formData.expiration_date', new Date(formData?.expiration_date).toLocaleDateString("en-US"))
    console.log('formData.expiration_time', formData?.expiration_time) */
  }else{
    text = formData?.final_text_edit;

  }
   
  const [count, setCount] = useState(text.length);
  const [editText, setEditText] = useState(text);

  const handleTextChange = (obj) => {
    setEditText(obj.target.value);
    setCount(obj.target.value.length);
    setFormData({ ...formData, final_text_edit: obj.target.value });

  };

  // const [msg, setMsg] = useState(initialState);
  // console.log(msg);
  // const { state } = msg;
  // const router = useRouter();

  // function onChange(e) {
  //   setMsg(() => ({
  //     ...msg,
  //     [e.target.name]: e.target.value,
  //   }));
  // }
  //state=editText;
  // async function createNewMsg() {
  //   if (!state) return;
  //   const id = uuid();
  //   msg.id = id;
  //   console.log(msg);

  //   await API.graphql({
  //     query: createMessage,
  //     variables: { input: msg },
  //     authMode: "AMAZON_COGNITO_USER_POOLS",
  //   });
  //   //router.push(`/msgs/${id}`);
  // }
  return (
    <div>
      <div className={styles.editMainDiv}>
        <div className={styles.editLeftDiv}>
          <h6 className={styles.editHeading}>
            Edit and Review Message
            <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt="N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText" style={{fontSize:".7em"}}>
              Check the message to confirm that you have a complete message. Remove any remaining [brackets], and edit as necessary.  
              </div>
            </div>
          </h6>
          <br></br>
          {/* <div className={styles.editPreviewDiv}>
            <SimpleMDE
              value={msg.state}
              onChange={(value) => setMsg({ ...msg, state: value })}
            />
          </div> */}
          <div style={{
                marginBottom: "-5px",
                width: "100%",
                backgroundColor: "#F8F8F8",
                padding: "1.5rem",
                borderRadius: ".2rem",
                borderWidth:"1px",
                border:"none",
                borderLeft:"5px solid #34517F",
                boxShadow:"none"
              }}>
          <textarea 
              type="text"
              rows={7}
              style={{
                backgroundColor: "#F8F8F8",
                width:"100%"
              }}
              name="postContent"  value = {editText} onChange={handleTextChange} spellCheck="true"/>
          </div>
          <p style={{ justifySelf: "end" }}> {count} of 90 Characters Used </p>
          <br></br>
          <br></br>
          {/* <div>
            <button
              type="button"
              className="mb-4 bg-blue-600 text-white 
       font-semibold px-8 py-2 rounded-lg"
              onClick={createNewMsg}
            >
              Update message
            </button>{" "}
          </div> */}
        </div>

        <div className="EditPreviewDiv" style={{ position: "relative" }}>
          
          <Image
            // width={"25%"}
            src={iPhone}
            alt="Cell Phone Image"
          />
          <div style={{ position: "absolute", top: "258px", left: "30px" }}>
            <p
              className="masterText"
              type="text"
              rows={7}
              maxLength="550"
              placeholder="Start Building a messages with dropdowns"
              style={{
                width: "inherit",
                fontSize: ".75em",
                height: "135px",
                width: "265.5px",
                lineHeight: "1.3em",
                backgroundColor: "#E5E5E5",
                border: "none",
                paddingRight: ".5rem",
                paddingLeft: "1rem",
                top: "8px",
                borderRadius: "0",
              }}
              spellCheck="true"
            >
              {editText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default withAuthenticator(Edit);
