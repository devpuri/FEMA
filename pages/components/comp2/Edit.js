import * as React from "react";

import iPhone from "../../../public/Iphone.png";
import Image from "next/image";
import infoIcon from "../../../public/info_Icon.png";

import { withAuthenticator } from "@aws-amplify/ui-react";
import { useState, useRef } from "react";
import { API, Storage } from "aws-amplify";
import { useRouter } from "next/router";
import { v4 as uuid } from "uuid";
import { createMessage } from "../../../src/graphql/mutations";
import styles from "../../../styles/Edit.module.css";
import dynamic from "next/dynamic";



const initialState = { state: "" };

function Edit({ formData, setFormData }) {

   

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
                Check the message to confirm that you have a complete message.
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
          <textarea
              color="white"
              type="text"
              rows={7}
              maxLength="180"
              className="full_height_Width"
              placeholder="Start Building a messages with dropdowns"
              value={"editText"}
              style={{
                marginBottom: "-5px",
                width: "inherit",
                backgroundColor: "#F8F8F8",
                border: "none",
                padding: "1.5rem",
                borderRadius: ".2rem",
                borderLeftColor: "#34517F",
              }}
            >
            </textarea>
          <p style={{ justifySelf: "end" }}> {"count"} of 90 Characters Used </p>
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
            style={{ margin: "0 0 0 15rem" }}
            width={"55%"}
            // width="200px"
            src={iPhone}
            alt="Picture of the author"
          />
          <div style={{ position: "absolute", top: "260px", left: "268px" }}>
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
                borderRadius: "0",
              }}
              spellCheck="true"
            >
              iuhhhhhxiu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Edit;
