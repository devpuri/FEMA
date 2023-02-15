import * as React from "react";
import Grid from "@mui/material/Grid";
import { useState } from "react";
import Example from "./Example";
import { EditText, EditTextarea } from "react-edit-text";
import styles from "../../../styles/components.module.css";

export default function ProtectiveAction({ formData, setFormData }) {
  const messageStyle = {
    fontSize: "1.5rem",
    color: "#34517F",
    margin: "1rem",
  };

  return (
    <div>
        <div className={styles.protectiveActionMain}>
          <Grid>
            <div className={styles.protectiveActionHeading}>
              <h7 style={messageStyle}>
                What protective actions do you want to recommend?
              </h7>
            </div>
            <br></br>
            <label>
              <Example formData={formData} setFormData={setFormData} />
            </label>

            <br></br>
            <br></br>

            <div
              style={{
                borderStyle: "solid",
                borderWidth: "0px",
                borderColor: "#34517F",
                padding: ".5rem",
                borderRadius: ".2rem",
                width: "40rem",
              }}
            >
              <label></label>
            </div>
          </Grid>

          <Grid>
            <label>Message preview: </label>
            <p
              className="masterText"
              inline
              type="text"
              rows={7}
              maxLength="550"
              placeholder="Start Building a messages with dropdowns"
              style={{
                width: "352px",
                fontSize: ".9em",
                height: "218px",
                backgroundColor: "#E5E5E5",
                border: "none",
                padding: "1.5rem",
                borderRadius: ".5rem",
                boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
              }}
              spellCheck="true"
            ></p>

            <p align="right"> {`10 of 360 Characters Used `} </p>
          </Grid>
        </div>
        </div>
  );
}
