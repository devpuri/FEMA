import { Divider } from "@mui/material"; //Importing the divider component from material UI library
import Grid from "@mui/material/Grid"; //Importing Grid component for layout and content alignment
import { Card, Col, Form, Row } from "react-bootstrap"; //Importing components from react-bootstrap library
import { useState } from "react"; // Importing useState hook to manage local state
import Button from "react-bootstrap/Button"; //Importing button component from bootstrap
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
      <div>
        <Grid className={styles.sourceMaingrid}>
          <Grid className={styles.headingContainer} style={{ textAlign: "center" }}>
            <h7
              style={{
                fontSize: "1.5rem",
                color: "#34517F",
              }}
            >
              Who is the message coming from?
            </h7>
            <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
                NOTE: This is the text to include in the info box. It will
                likely be a short paragraph of guidance directing the user what
                to do next or things to consider while making message creation
                choices
              </div>
            </div>
          </Grid>
          <label style={{fontWeight:"500", fontSize:"1.1rem"}}>
                        <br></br>
                        <br></br>
                        <select style={mystyle} data-live-search="true" onChange={messageChange} value={formData.message_from}>
                            <option selected value = "Select an option">Select an option</option>
                            <option value="Albany" >Albany</option>
                            <option value="Belmont">Belmont</option>
                            <option value="Binghamton">Binghamton</option>
                            <option value="City of Houston">City of Houston</option>
                            <option value="Cortland">Cortland</option>
                            <option value="Buffalo">Buffalo</option>
                            <option value="Poughkeepsie" >Poughkeepsie</option>
                            <option value="Boston">Boston</option>
                            <option value="Malone">Malone</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Catskill">Catskill</option>
                            <option value="New jersey">New jersey</option>
                            <option value="	Rochester" >Rochester</option>
                            <option value="Oakland">Oakland</option>
                            <option value="San Andreas">San Andreas</option>
                            <option value="Nevada City">Nevada City</option>
                            <option value="Santa Ana">Santa Ana</option>
                            <option value="San Bernardino and San Diego">San Bernardino and San Diego</option>
                            <option value="Hollister" >Hollister</option>
                            <option value="San Francisco">San Francisco</option>
                            <option value="Redwood City">Redwood City</option>
                            <option value="California">California</option>
                            <option value="Ohio">Ohio</option>
                            <option value="Jackson">Jackson</option>
                            <option value="Oroville" >Oroville</option>
                            <option value="Sacramento county">Sacramento county</option>

                        </select>
                    </label>
                    
                </Grid>

          <Grid className={styles.previewContainer}  textAlign="center">
            <br></br>
            <br></br>

            <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px" }}>
              Message preview:{" "}
            </label>
            <br></br>
            <br></br>

            <Card
              style={{
                backgroundColor: "white",
                borderColor: "white",
                width: 400,
              }}
            >
              <textarea
                type="text"
                rows={7}
                maxLength="180"
                className="full_height_Width"
                value ={formData.message_from}
                placeholder="Start Building a messages with dropdowns"
                style={{
                  width: "inherit",
                  backgroundColor: "#E5E5E5",
                  border: "none",
                  padding: "1.5rem",
                  borderRadius: ".5rem",
                  boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
                }}
              >
              </textarea>
            </Card>
            <p align="right"> {formData.message_from.length}{` of 360 Characters Used `} </p>
          </Grid>
        </div>
      </div>
  );
}
