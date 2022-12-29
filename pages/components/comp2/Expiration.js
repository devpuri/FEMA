import * as React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';

export default function Expiration(){
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "500px"
    };
   

    return (
        <div>
        <h1> Expiration page
        </h1>
        <div>
           
          
            <Grid container spacing={3}>

                <Grid item xs={6}>
                    
                    <label for="country"></label>
    
                    <input type="date" id="birthday" name="birthday" />
                    <br></br>
                   <input type="time" id="time" />
                </Grid>

                <Grid item xs={6}>
                    <label>Message preview: </label>
                    <Card>
                        <textarea
                            type="text"
                            rows={5}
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