import { useState, useEffect } from "react";
import { API } from "aws-amplify";
import { listMessages } from "./../src/graphql/queries";
import { Grid } from "@mui/material";
import Image from 'next/image'
import homeImage from '../public/homeImage.png'
import DSHSeal from '../public/DHSseal.png'
import styles from "../styles/index.module.css"

import { MdKeyboardArrowDown } from "react-icons/md";

export default function Home() {

  const [msgs, setMsgs] = useState([]);

  /* useEffect(() => {
    fetchMsgs();
  }, []);

  async function fetchMsgs() {
    const msgData = await API.graphql({
      query: listMessages
    });
    setMsgs(msgData.data.listMessages.items)
  } */

  return (
    <div>
      <div className={styles.mainIndexDiv}>


        <div  >
          <h1 style={{ textAlign: "center", fontFamily: 'Playfair Display', fontSize: "2.4em" }}>Message Design Dashboard Prototype</h1>
          <br></br>
          <div style={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            flexDirection: "row",
          }}>

            <p style={{ width: "35rem", textAlign: "left", fontSize: "1.05em", fontFamily: "Playfair Display" }}>
              The Message Design Dashboard (MDD) Prototype helps you write a wireless emergency alert using a database of message content that includes impacts/consequences and protective actions associated with specific hazards.
              <br />
              <br />
              Select Sign In located in top right of page to get started.
            </p>
          </div>

          <br></br>
          <br></br>
          <div className={styles.learnMoreLabel}>
            <a href="#section-2">
              Click to learn more about the MDD
            </a>
            <br></br>
            <MdKeyboardArrowDown style={{ color: "#206796" }} />
          </div>
        </div>



        <div className={styles.imageContainer}>
          <br></br>
          <Image alt="Phone Image"
            style={{ width: "200px" }}
            src={homeImage}
          />
        </div>
      </div>


      <div>
        <h1 style={{ marginTop: "10rem", textAlign: "center", fontFamily: 'Playfair Display', fontSize: "2.4em" }}>
          About Message Design Dashboard
        </h1>


        <div style={{
            margin: "3rem 8rem 10rem 8rem",
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          flexDirection: "row",
          columnGap:"5rem"
        }}>

          <div id="section-2" style={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            flexDirection: "column",
          }}>

            <p style={{ width: "40rem", textAlign: "left", fontSize: "1.05em", fontFamily: "Playfair Display", lineHeight: "2rem" }}>
              Welcome to the MDD Prototype!

              Funded by the US Federal Emergency Management Agency (FEMA), the MDD project aims to allow alerting authorities across the United States to write effective Wireless Emergency Alert (WEA) messages. More specifically, the MDD will provide alerting authorities with the ability to quickly write a message using a lexicon of research-tested message content that includes impacts/consequences and protective actions associated with specific hazards.

              The MDD prototype was developed based on several research efforts, including (1) A current practice review of existing off-the-shelf alert originating software; (2) Interviews with alerting authorities across the United States concerning the enablers and challenges that influence effective message writing; and (3) Prior research on impact statements and associated protective actions.

              This prototype evaluation seeks to collect and analyze alerting authorities’ overall feedback on the MDD prototype. The collected data will help the UAlbany research team to assess the usefulness, ease of use, and clarity of the MDD prototype and identify areas for further refinement and potential improvements. This evaluation is by invitation only, so please do not share the website link with other colleagues.

              <br />
              <br />
            </p>
            <p style={{ textAlign: "center" }}>
              Select Sign In located in top right of page to get started.
            </p>
          </div>

          <div>
          
          <p>More information:</p>
          
          <ul style={{listStyleType: "circle"}}>
            <li>
            Message Design Dashboard for Wireless Emergency Alerts
            </li>
            <li>
            Integrated Public Alert & Warning System
            </li>
            <li>
            Federal Emergency Management Agency
            </li>
          </ul>
          <br />
          <br />
            
          <p> Have questions? Contact us.</p>
            <ul style={{listStyleType: "circle"}}>
            <li>
            For questions about the project: gburke2@albany.edu (G. Brian Burke)
            </li>
            <li>
            For questions about the evaluation: tchen9@albany.edu (Tzuhao Chen)
            </li>
          </ul>

            
          </div>
            
             

        </div>

      </div>

      {/* {
        msgs.map((message, index) => (
          <p key={index}>{message.firstName}</p>

        ))
      } */}
      <footer style={{ position: "fixed", bottom: "0", backgroundColor: "#005287", height: "6.5rem", width: "100%", marginTop: "10.3rem", color: "white", padding: "1rem" }}>
      <Grid container>


        <div style={{
          margin:"0 2rem",
          display: "flex",
          width:"100%",
          justifyContent: "space-between",
          alignContent: "center",
          flexDirection: "row",
          alignItems: "center",
        }}>
          <div style={{display:"flex", flexDirection:"row",
          alignItems: "center",
          alignContent: "center",}}>
            <Image
              style={{ width: "70px", marginRight:"1rem" }}
              src={DSHSeal}
              alt="Logo"
            />

            <label>FEMA</label>

          </div>

          <label style={{width:"100%", textAlign:"center", fontSize: "1.14rem", marginLeft: "3rem", justifySelf: "center", lineHeight: "62px" }}>This project is funded by the US Federal Emergency Management Agency (FEMA) Award Number 70FA5021C00000016.</label>
        </div>

        </Grid>
      </footer>
    </div>


  )
}
