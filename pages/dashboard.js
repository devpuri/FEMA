import { withAuthenticator, AmplifySignOut } from "@aws-amplify/ui-react";
import Link from "next/link";
import { Grid } from "@mui/material";
import { useState, useEffect } from "react";
// import { API,  graphqlOperation } from "aws-amplify";
import { Auth } from "aws-amplify";
import { listMessages, msgsByUsername } from "./../src/graphql/queries";
//import CreateMessage from "./pages/create-message";

function message(step) {

}

function Dashboard({ formData, setFormData }){
  
  
  const handleButton = (e) => {
    setFormData({ ...formData, message_type: '90' ,passToSource :true });
  };
  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    fetchMsgs();
  }, []);

  async function fetchMsgs() {
    const  username2  = await Auth.currentAuthenticatedUser();
    console.log(username2.attributes.sub + "::"+ username2.username);
   // const msgData2 = await API.graphql(graphqlOperation(msgsByUsername, { username: username2.username }));
   /* const msgData3 = await API.graphql({
     query: msgsByUsername,
     variables: { username: username2.attributes.sub + "::"+ username2.username }   
    });
    console.log(msgData3) */

    //  const msgData = await API.graphql({
    //   query: listMessages 
    //  });
    //  console.log(msgData)
    //setMsgs(msgData2.data.msgsByUsername.items)

    //console.log(msgData2.data.msgsByUsername.items);
  }

    return (
        <div style={{margin:"1rem"}}>
        <Grid container  spacing={2}>
      
          <br></br>
          <Grid item xs={2}>
            <div style={{backgroundColor: "#fff",padding: "1rem",marginTop: "1rem"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.3rem"}}>Resources</h1>
              <hr />
            </div>
            <Grid item xs={8}>
              <p style={{ color:"#000", marginLeft: '1.8rem'}}>Links to Future Resources such as: IPAWS Lab, IPAWS Lab Support Phone Number, MDD Training Video, MDD User Guide</p> 

              </Grid>

          </Grid>
  
          <Grid item xs={9}>
            <div style={{backgroundColor: "#F8F6F8",padding: "1rem",margin: "1rem 0"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.8rem", marginBottom:"2rem"}}>Dashboard</h1>
                     
  
  
            <Grid container spacing={7} alignItems="center" justifyContent="center" >
              <Grid item xs={4}>
               {/* <Link href="/create-msg1">
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem", width: "275px"}}>
                    <p style={{textAlign:"center", color:"#fff"}}>Create New 90-Character WEA</p>
                  </div>
              </Link>  */}
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem", width: "275px"}}>
                    <button style={{textAlign:"center", color:"#fff"}} onClick={handleButton}>Create New 90-Character WEA</button>
                  </div>
              </Grid>
              <Grid item xs={4}>
                <Link href="/create-msg2">
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem", width: "275px"}}>
                    <p href="/Firstpage" style={{textAlign:"center", color:"#fff"}}>Create New 360-Character WEA</p>
                  </div>
                </Link>
              </Grid>
              
          </Grid>

        
          <br></br>
          <br></br>
          <br></br>
  
          <h4 style={{textAlign:"center", color:"#005287", fontSize:"1.3rem"}}> 
          Examples for previously created WEA messages</h4>
          <br></br>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#005287"}}>Size</p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#005287"}}>Timing</p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#005287"}}>Hazard</p>
              </Grid>
              <Grid item xs={8}>
              <p style={{ textAlign:"center", color:"#005287"}}>Previously Created Messages</p>
              </Grid>
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>Pre-event</p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>Heavy Rain </p>
              </Grid>
              <Grid item xs={8}>
              <p style={{ color:"#000"}}>Montgomery County EM: HEAVY RAIN in Montgomery County expected to begin at 9:00 AM will reduce visibility and cause flooding of roadways and low-lying areas. AVOID rising water. AVOID travel until further notice. CHECK our Facebook page for updates at https://www.facebook.com/MCNYEMO/.</p>
              </Grid>
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>During/Post </p>
              </Grid>
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>High Winds </p>
              </Grid>
              <Grid item xs={8}>
              <p style={{ color:"#000"}}>Montgomery County EM: HIGH WIND warning in Montgomery County. High winds are dangerous winds that can cause power outages, damage to buildings, and carry flying debris, which can cause severe injury or death. IF OUTSIDE or DRIVING, go inside the nearest sturdy building, in a small interior room or on the lowest level. STAY indoors until further notice. </p>
              </Grid>
          </Grid>
          <br></br>
          </div>
        </Grid>
           
          </Grid>
          </div>
          
    );
    }
  export default withAuthenticator(Dashboard);
  