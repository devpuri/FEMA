import * as React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Calendar from 'react-calendar'
import TP, { TimePickerProps } from 'react-time-picker/dist/entry.nostyle';
import moment from "moment";

export default function Expiration({ formData, setFormData }){
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "500px"
    };
    const messageStyle = {
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"
    }
    //const [value, onChange] = useState(new Date());
    //handle change function of expiration date
    const onChangeDate = e => {
        //const newDate = moment(new Date(e)).format('YYYY-MM-DD');
        const newDate = new Date(e);
        setFormData({ ...formData, expiration_date : newDate});
        //setValue(newDate);
         //value picked from date picker
      };
       //handle change function of expiration time
      const onChangeTime = e => {
        setFormData({ ...formData, expiration_time : e.target.value });
        
      };

    return (
        <div>
            
          
            <Grid container spacing={3}>

                <Grid item xs={8}>
                    <br></br>
                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                    <h7 style={messageStyle}>When does this message expire?</h7>
                    </div>
           
                    
                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <Calendar style={{borderRadius:"2rem"}} onChange={(e)=>onChangeDate(e)} value={formData.expiration_date} />
                    </div>
                    <br></br>
                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <input type="time" value={formData.expiration_time} onChange={(e)=>onChangeTime(e)}/>
                    </div>
                    <br></br>
                </Grid>

                <Grid item xs={4}>
                    <label>Message preview: </label>
                    <p className="masterText" 
                            type="text"
                            rows={7}
                            maxLength='550'
                            placeholder="Start Building a messages with dropdowns"
                            style={{ width: "inherit", 
                            fontSize:".9em",
                            height:"218px",
                            backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                            spellCheck="true"
                        >
                       Sacramento County. DAM FAILURE in south end of Folsom Lake. Potential for life threatening flooding to occur and catastrophic amounts of fast moving water. LEAVE area near south west of Lake or MOVE to higher ground NOW. AVOID area until further notice. CHECK www.saccounty.gov for updates.
                        </p>
                        <p align="right"> {`290 of 360 Characters Used `} </p>
                  
                    <Button>Save</Button>

                </Grid>
            </Grid>
        </div>
    );
}