import { Divider } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import * as React from 'react';
import Image from 'next/image'
import infoIcon from '../../../public/info_Icon.png'



export default function Source({ formData, setFormData }){
    const data = "This is data from Child Component to the Parent Component."
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "300px"
    };
   //On change function to capture user input and store in sate
    const messageChange = (e) => {
      setFormData({ ...formData, message_from: e.currentTarget.value });
    };
    return (
        <div>
        <div>
           <Grid container spacing={4}>
                <Grid style={{textAlign:"center"}} item xs={8} >
                <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <h7
            style={{
              fontSize: "1.5rem",
              color: "#34517F",
            }}
          >
            Who is the message coming from?
          </h7>
          <div className='tooltip' style={{ marginLeft: "20px" }}>
            <Image style={{ width: "21px" }} src={infoIcon}></Image>
            <div className='tooltipText'>
              NOTE: This is the text to include in the info box. It will likely
              be a short paragraph of guidance directing the user what to do
              next or things to consider while making message creation choices
            </div>
          </div>
                <label style={{fontWeight:"500", fontSize:"1.1rem"}}>
                        <br></br>
                        <br></br>
                        <select style={mystyle} data-live-search="true" onChange={messageChange} value={formData.message_from}>
                            <option selected disabled hidden>Select </option>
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

                <Grid item xs={4} textAlign="center" >
                <br></br>
                <br></br>

                <label text-align= "center" style={{fontSize:"20px"}}>Message preview: </label>
                <br></br>
                <br></br>
                
                <Card style={{backgroundColor:"white", borderColor: "white", width: 400}}>
                    <textarea
                        type="text"
                        rows={7}
                        maxLength='180'
                        className="full_height_Width"
                        placeholder="Start Building a messages with dropdowns"
                        style={{ width: "inherit", backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                       
                    >
                        {/* {`You selected ${value}`} */}
                    </textarea>
                </Card>
              
                <Button>Save</Button>
                </Grid>
            </Grid>
        </div>
        </div>
    );
}