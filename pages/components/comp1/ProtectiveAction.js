import * as React from 'react';
import Grid from '@mui/material/Grid';
import { useState } from 'react';
import Example from './Example';
import { EditText, EditTextarea } from 'react-edit-text';
import Image from 'next/image' //Importing image component
import infoIcon from '../../../public/info_Icon.png' //Importing info icon

export default function ProtectiveAction({ formData, setFormData }){
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "300px"
    };

    const messageStyle = {
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"
    }
   

    return (
        <div>
        <div>
            <br></br>
            <h7 style={{fontSize: '1.5rem', color: '#34517F', margin:"1rem"}}>Which protective action do you want to recommend?</h7>
            <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
              Select the most important action people at greatest risk should take to protect themselves
              </div>
            </div>
            <Grid container spacing={3}>

                <Grid item xs={8} >
                <br></br>
                    <label>
                       <Example formData={formData} setFormData={setFormData}/>
                        {/*
                        Choose:
                        <select style={mystyle} value={value} onChange={handleChange} data-live-search="true" >
                            <option selected disabled hidden>Select </option>
                            <option value="Earthquake: As foreshock in this location shelter in place could include curfew?" >Earthquake: As foreshock in this location shelter in place could include curfew? </option>
                            <option value="Earthquake: As foreshock in this location evacuate leave building now">Earthquake: As foreshock in this location evacuate leave building now</option>
                            <option value="Earthquake: As foreshock in this location avoid do not enter building">Earthquake: As foreshock in this location avoid do not enter building</option>
                            <option value="Earthquake: As foreshock in this location rearrange household items">Earthquake: As foreshock in this location rearrange household items</option>
                            <option value=" Earthquake: Post initiation early warning in this location shelter in place could include curfew?now"> Earthquake: Post initiation early warning in this location shelter in place could include curfew?now</option>
                        </select>
    */}
                    </label>

                    <br></br>
                    <br></br>
                    
                    <div style={{borderStyle: "solid",borderWidth:"0px", borderColor: '#34517F', padding:".5rem", borderRadius:".2rem", width:"40rem"}}>
                        <label>
                        </label>
                    </div>
                </Grid>

                <Grid item xs={4} >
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
                            spellCheck="true">
                        </p>
                        
                        <button>
                        Save
                        </button>
                </Grid>
            </Grid>
        </div>
        </div>
    );
}