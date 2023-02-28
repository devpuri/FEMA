import * as React from 'react';
import Grid from '@mui/material/Grid';
import { useState } from 'react';
import Example from './Example';
import { EditText, EditTextarea } from 'react-edit-text';

import iPhone from '../../../public/Iphone.png'
import Button from 'react-bootstrap/Button';
import Image from 'next/image'
import infoIcon from "../../../public/info_Icon.png";

export default function Edit({ formData, setFormData }){
    var text = formData.preview_message +' '+ formData.hazard.protectiveaction[0].text +' ' +(formData.expiration_date != '' && new Date(formData.expiration_date).toLocaleDateString('en-US'))+'-' + (formData.expiration_time != '' && formData.expiration_time);
    const [count, setCount] = React.useState(text.length);
    const [editText, setEditText] = useState(text);
    
    const messageStyle = {
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"
    }
    
    const handleTextChange = (obj) => {
         setEditText(obj.target.value);
         setCount(obj.target.value.length);
         setFormData({ ...formData, final_text_edit: obj.target.value });
      };

    return (
        <div>
            <Grid container spacing={1}>
            <Grid item xs={6}>
                    <h7 style={{
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"}}>Edit and Review Message</h7>
                      <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
              Check the message to confirm that you have a complete message.
              </div>
            </div>
                    <br></br>
                    <br></br>
                    <div style={{backgroundColor:"white", borderColor: "white", width: 600, borderLeftColor:"#34517F", borderLeftWidth: ".4rem"}}>
                    <textarea
                type="text"
                rows={7}
                autofocus ="true"
                maxLength="180"
                className="full_height_Width"
                placeholder="Start Building a messages with dropdowns"
                onChange = {handleTextChange}
                value ={editText}
                style={{
                  width: "inherit",
                  backgroundColor: "#E5E5E5",
                  border: "none",
                  padding: "1.5rem",
                  borderRadius: ".5rem",
                  boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
                }}
              >
              </textarea>
                    </div>
                        
                    <p align="right"> {count}{` of 90 Characters Used `} </p>
               
                    <br></br>
                    <p align="centre"> {count} of 90 Characters Used  </p>
                    <p align="centre"> {`Grade Level : 5th Grade - Good`} </p>
                    <br></br>
                    <br></br>
                    <Button align="centre" primary >COPY</Button>
                </Grid> 

                <Grid item xs={4}>
                    <div style={{position: "fixed", top:"170px", }}>
                        <Image
                        style={{margin:"0 0 0 15rem"}} width={"55%"}
                        // width="200px"
                        src={iPhone}
                        alt="Picture of the author"
                        />
                    </div>
                    <div style={{position: "relative", top:"260px", left:"266px"}}>
                        <p className="masterText" 
                            type="text"
                            rows={7}
                            maxLength='550'
                            placeholder="Start Building a messages with dropdowns"
                            style={{ width: "inherit", 
                            fontSize:".75em",
                            height:"145px",
                            width:"261.5px",
                            lineHeight:"1.3em",
                            backgroundColor:"#E5E5E5", border:"none",paddingRight:".5rem", paddingLeft:"1rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                            spellCheck="true">
                                {editText}
                        </p>
                    </div>
                </Grid>
                </Grid>
                
        </div>
    );
}