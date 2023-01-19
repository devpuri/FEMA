import { useState, useEffect } from "react";
import { API } from "aws-amplify";
import { listMessages } from "./../src/graphql/queries";
import { Grid } from "@mui/material";
import Image from 'next/image'
import homeImage from '../public/homeImage.png'
import DSHSeal from '../public/DHSseal.png'

import { MdKeyboardArrowDown } from "react-icons/md";

export default function Home() {

  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    fetchMsgs();
  }, []);

  async function fetchMsgs() {
    const msgData = await API.graphql({
      query: listMessages
    });
    setMsgs(msgData.data.listMessages.items)
  }

  return (
    <div>
    <Grid container alignItems="center" justifyContent="center" spacing={2}>
        <br></br>
        

        <Grid item xs={7} alignItems="center" justifyContent="center">
          <h1 style={{ textAlign:"center", fontFamily: 'Playfair Display', fontSize:"2.4em"}}>Message Design Dashboard Prototype</h1>
          <br></br>
          <div style={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            flexDirection: "row",}}>

          <p style={{width:"34rem", textAlign:"center", fontSize:"1.05em", fontFamily:"Playfair Display"}}>
            The Messsage Design Dashboard (MDD) Prototype helps you write a wireless emergency alert using a database of message content that includes impacts/consequences and protective actions associated with specific hazards.
            <br/>
            <br/>
            Select Log In located in top right of page to get started.
          </p>
          </div>

            <br></br>
            <br></br>
          <div style={{textAlign:"center", margin:"7rem 0 0 0", color:"#206796"}}>
          <label>
            Click to learn more about the MDD
          </label>
          <br></br>
          <MdKeyboardArrowDown style={{color:"#206796"}}/>
        </div>
        </Grid>

        

        <Grid item xs={3}>
          <br></br>
          <Image
            style={{ width: "200px" }}
      // width="200px"
      src={homeImage}
      alt="Picture of the author"
    />
        </Grid>
      </Grid>
      
    {
      msgs.map((message , index)=> (
        <p key={index}>{message.firstName}</p>

      ))
    }<footer style={{position:"fixed",bottom:"0", backgroundColor:"#005287", height:"6.5rem",width:"100%", marginTop:"6.3rem", color:"white", padding:"1rem"}}>
    <Grid container>
    

      <div style={{
        marginLeft:"3rem",
      display: "flex",
      justifyContent: "center",
      alignContent: "center",
      flexDirection: "row",
    }}>
      <Image
        style={{ width: "70px"}}
        src={DSHSeal}
        alt="Logo"
      />

    <label style={{fontSize:"1.14rem", marginLeft:"3rem", justifySelf:"center", lineHeight:"62px"}}>This project is funded by the US Federal Emergency Management Agency (FEMA) Award Number 96760.</label>
      </div>  

   </Grid>
   </footer>
    </div>
    
    
  )
}
