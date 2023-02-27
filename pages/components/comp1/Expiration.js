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
import styles from "../../../styles/components.module.css"
import infoIcon from "../../../public/info_Icon.png";
import Image from 'next/image'

export default function Expiration({ formData, setFormData }){

    const messageStyle = {
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"
    }
    //sk-1 onchange event Date Change
    const onChangeDate = e => {
        const newDate = new Date(e);
        setFormData({ ...formData, expiration_date : newDate});
      };
    //sk-1 onchange event of expiration time
    const onChangeTime = e => {
        setFormData({ ...formData, expiration_time : e.target.value });
        
    };
    return (
            <Grid className={styles.expirationMain}>

                <Grid >
                    <br></br>

                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <h7 style={{fontSize: '1.5rem', color: '#34517F', margin:"1rem"}}>When does this message expire?</h7>
                        <div className="tooltip" style={{ margin: "0 0 5px 20px" }}>
                            <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
                            <div className="tooltipText">
                            NOTE: Select a Expiration for the message. Select Skip if expiration is not needed
                        </div>
                  </div>
                    </div>
                    
                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <Calendar style={{borderRadius:"2rem"}} onChange={(e)=>onChangeDate(e)} value={formData.expiration_date} />
                    </div>

                    <br></br>
                    <div style={{ display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <input type="time" value={formData.expiration_time} onChange={(e)=>onChangeTime(e)} />
                    </div>
                    <br></br>
                </Grid>

                <div >
                    <label>Message preview: </label>
                    <p className="masterText" 
                    type="text"
                    rows={7}
                    maxLength='550'
                    placeholder="Start Building a messages with dropdowns"
                    style={{ width: "352px", 
                    fontSize:".9em",
                    height:"218px",
                    backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                    spellCheck="true">       
                       Sacramento County. DAM FAILURE in south end of Folsom Lake. Potential for life threatening flooding to occur and catastrophic amounts of fast moving water. LEAVE area near south west of Lake or MOVE to higher ground NOW. AVOID area until further notice. CHECK www.saccounty.gov for updates.
                    </p>
                    <p align="right"> {`290 of 360 Characters Used `} </p>
                  
                    <Button>Save</Button>

                </div>
            </Grid>
    );
}