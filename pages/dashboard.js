import { withAuthenticator, AmplifySignOut } from "@aws-amplify/ui-react";
import Link from "next/link";
import { Grid } from "@mui/material";
import { useState, useEffect } from "react";
// import { API,  graphqlOperation } from "aws-amplify";
import { Auth } from "aws-amplify";
import { listMessages, msgsByUsername } from "./../src/graphql/queries";


function Dashboard(){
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
          <Grid item xs={3}>
            <div style={{backgroundColor: "#fff",padding: "1rem",marginTop: "1rem"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.3rem"}}>Resources</h1>
              <hr />
            </div>
            <Grid item xs={8}>
              <p style={{ color:"#000", marginLeft: '1.8rem'}}>Links to Furture Resources</p> 

              </Grid>
          </Grid>
  
          <Grid item xs={9}>
            <div style={{backgroundColor: "#F8F6F8",padding: "1rem",margin: "1rem 0"}}>
              <h1 style={{textAlign:"center", color:"#005287", fontSize:"1.8rem", marginBottom:"2rem"}}>Dashboard</h1>
            
  
  
            <Grid container spacing={7} alignItems="center" justifyContent="center" >
              <Grid item xs={4}>
               <Link href="/create-msg1">
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"2rem",borderRadius:".5rem", width: "275px"}}>
                    <p style={{textAlign:"center", color:"#fff"}}>Create New 90-Character WEA</p>
                  </div>
              </Link> 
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
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={8}>
              <p style={{ color:"#000"}}>Albany EM: Earthquake. An EARTHQUAKE occurred in Albany. There is a high risk of injury or death from being struck by falling objects, electrocution from downed power lines, and fires from broken gas lines. Aftershocks may occur. Call or text 911 if you or others are injured ‘til 02/18/21 9pm.</p>

              </Grid>
              {/* <Grid item xs={3}>
              <a href="/editdash">
              <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"1rem",borderRadius:".5rem", width: "150px"}}>
                <p style={{textAlign:"center", color:"#fff"}}>Copy & Edit </p>
              </div>
          </a> 
            </Grid> */}
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
              <Grid item xs={1}>
                <p style={{ color:"#000"}}>360</p>
              </Grid>
              <Grid item xs={8}>
              <p style={{ color:"#000"}}>Albany EM: Earthquake. An EARTHQUAKE occurred in Albany. There is a high risk of injury or death from being struck by falling objects, electrocution from downed power lines, and fires from broken gas lines. Aftershocks may occur. Call or text 911 if you or others are injured ‘til 02/18/21 9pm.</p>
              </Grid>
              {/* <Grid item xs={3}>
              <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"1rem",borderRadius:".5rem", width: "150px"}}>
                <p style={{textAlign:"center", color:"#fff"}}>Copy & Edit </p>
              </div>
            </Grid> */}
          </Grid>
          <br></br>
          <Grid container alignItems="center" justifyContent="center" >
          {/* <Grid item xs={1}>
          {
            msgs.map((message , index)=> (
              <div>
             
              </div>
            ))
          }
              </Grid> */}
          {/* <Grid item xs={8}>
          {
            msgs.map((message , index)=> (
              <div>
              <p key={index}>{message.state}</p>
              </div>
            ))
          }
            </Grid> */}
              {/* <Grid item xs={3}>
              {
                msgs.map((message , index)=> (
                  <div style={{backgroundColor: "#005287", marginLeft:"1rem", padding:"1rem",borderRadius:".5rem", width: "150px"}}>
                  <p style={{textAlign:"center", color:"#fff"}}>Copy & Edit </p>
                </div>
                ))
              }</Grid> */}
            
          </Grid>
          </div>
          
      </Grid>
      
        </Grid>
       
        </div>
    );
  };
  
  export default withAuthenticator(Dashboard);
  