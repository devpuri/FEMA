
import { Grid } from "@mui/material";
import { listMddmessages } from "./../src/graphql/queries";
import { useState, useEffect } from "react";
import { API } from "aws-amplify";
import { listMessages } from "./../src/graphql/queries";
import Image from 'next/image'
import homeImage from '../public/homeImage.png'
import DSHSeal from '../public/DHSseal.png'
import styles from "../styles/index.module.css"
import { withAuthenticator, AmplifySignOut } from "@aws-amplify/ui-react";

import { MdKeyboardArrowDown } from "react-icons/md";
function Dashboard(){
  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    fetchMsgs();
  }, []);

  async function fetchMsgs() {
    const msgData = await API.graphql({
      query: listMessages
    });
    setMsgs(msgData.data.listMessages.items)
    console.log(msgData.data.listMessages.items)
  }

    return (
        <div style={{margin:"1rem"}}>
        <Grid container  spacing={2}>
      
          <br></br>
          <Grid item xs={3}>
            <div style={{backgroundColor: "#fff",padding: "1rem",marginTop: "1rem"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.3rem"}}>Resources</h1>
              <hr />
            </div>
          </Grid>
  
          <Grid item xs={9}>
            <div style={{backgroundColor: "#F8F6F8",padding: "1rem",margin: "1rem 0"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.8rem", marginBottom:"2rem"}}>Dashboard</h1>
            
  
  
            <Grid container spacing={7} alignItems="center" justifyContent="center" >
              <Grid item xs={4}>
               <a href="/create-msg1">
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem",}}>
                    <p style={{textAlign:"center", color:"#fff"}}>Create New 90-Character WEA</p>
                  </div>
              </a> 
              </Grid>
              <Grid item xs={4}>
                <a href="/create-msg2">
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem",}}>
                    <p href="/Firstpage" style={{textAlign:"center", color:"#fff"}}>Create New 360-Character WEA</p>
                  </div>
                </a>
              </Grid>
          </Grid>
          <br></br>
          <br></br>
          <br></br>
  
          <h4 style={{fontWeight:200}}>Previously sent out WEA messages</h4>
          <br></br>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={3}>
                <p style={{ color:"#000"}}>Albany EM: Earthquake.</p>
              </Grid>
              <Grid item xs={8}>
                <p style={{ color:"#000"}}>Albany EM: Earthquake. An EARTHQUAKE occurred in Albany. There is a high risk of injury or death from being struck by falling objects, electrocution from downed power lines, and fires from broken gas lines. Aftershocks may occur. Call or text 911 if you or others are injured ‘til 02/18/21 9pm.</p>
            </Grid>
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={3}>
                <p style={{ color:"#000"}}>Albany EM: Earthquake.</p>
              </Grid>
              <Grid item xs={8}>
                <p style={{ color:"#000"}}>Albany EM: Earthquake. An EARTHQUAKE occurred in Albany. There is a high risk of injury or death from being struck by falling objects, electrocution from downed power lines, and fires from broken gas lines. Aftershocks may occur. Call or text 911 if you or others are injured ‘til 02/18/21 9pm.</p>
            </Grid>
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
          <Grid item xs={1}>
          {
            msgs.map((message , index)=> (
              <div>
              <p key={index}>{message.city}</p>
              </div>
            ))
          }
              </Grid>
          <Grid item xs={3}>
          {
            msgs.map((message , index)=> (
              <div>
              <p key={index}>{message.createdAt}</p>
              </div>
            ))
          }
            </Grid>
              <Grid item xs={8}>
              {
                msgs.map((message , index)=> (
                  <div>
                  
                  <p key={index}>{message.state}</p>
                  </div>
                ))
              }</Grid>
            
          </Grid>
          </div>
          
      </Grid>
      
        </Grid>
       
        </div>
    );
  };
  
  export default  withAuthenticator(Dashboard);
  