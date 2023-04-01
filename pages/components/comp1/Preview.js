import * as React from "react";
import Link from "next/link";
import { Grid } from "@mui/material";
import iPhone from "../../../public/Iphone.png";
import Image from "next/image";
// import Link from 'next/link'; 


export default function Preview({ formData, setFormData }) {
  return (
    <div style={{ margin: "1rem" }}>
      <Grid container spacing={2}>
        <br></br>
        <Grid item xs={10}>
          <div
            style={{
              backgroundColor: "#F8F6F8",
              padding: "1rem",
              margin: "1rem 0",
            }}
          >
            <h1
              style={{
                textAlign: "center",
                color: "#005287",
                fontSize: "1.8rem",
                marginBottom: "1rem",
              }}
            >
              Completed Messages
            </h1>
            <p style={{ textAlign: "center" }}>
              Copy messages to clipboard for use in your message originating
              application.
            </p>

            <div style={{ marginTop: "3rem" }}></div>

            {/* <br></br> */}

            <div
              className="EditPreviewDiv"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                justifyItems:"center"
              }}
            >
              <div className="90CharSection" style={{
                position: "relative"}}>
                <div
                  style={{
                    backgroundColor: "#005287",
                    margin: "0 0 1rem 1rem",
                    padding: "2rem",
                    borderRadius: ".5rem",
                    width: "287px",
                  }}
                >
                  <p style={{ textAlign: "center", color: "#fff" }}>
                    Copy 90-Character WEA Message to Clipboard
                  </p>
                </div>
                <Image
                  // width={"25%"}
                  width="20px"
                  src={iPhone}
                  alt="Picture of the author"
                />
                <div
                  style={{ position: "absolute", top: "388px", left: "30px" }}
                >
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
                   {formData?.final_text_edit}
                  </p>
                </div>
              </div>
              <div className="360CharSection" style={{
                position: "relative"}}>
                <div
                  style={{
                    backgroundColor: "#005287",
                    margin: "0 0 1rem 1rem",
                    padding: "2rem",
                    borderRadius: ".5rem",
                    width: "287px",
                  }}
                >
                  <Link href="/create-msg2">
                  <p style={{ textAlign: "center", color: "#fff" }}>
                    Start Creating 360-Character WEA Message
                  </p>
      </Link>
                  
                </div>
                <Image
                  // width={"25%"}
                  width="20px"
                  src={iPhone}
                  alt="Picture of the author"
                />
                <div
                  style={{ position: "absolute", top: "388px", left: "30px" }}
                >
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
                  </p>
                </div>
              </div>
            </div>
            <br></br>
            <br></br>
          </div>
        </Grid>

        {/* <Grid item xs={3}>
          <div
            style={{
              backgroundColor: "#fff",
              padding: "1rem",
              marginTop: "1rem",
            }}
          >
            <h1
              style={{
                textAlign: "center",
                color: "#005287",
                fontSize: "1.3rem",
              }}
            >
              Resources
            </h1>
            <hr />
          </div>
          <Grid item xs={8}>
              <p style={{ color:"#000", marginLeft: '1.8rem', width:"100%"}}>Links to Future Resources</p> 

              </Grid>
        </Grid> */}
      </Grid>
    </div>
  );
}
