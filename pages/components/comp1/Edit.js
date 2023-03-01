import * as React from 'react';
import Grid from '@mui/material/Grid';
import Example from './Example';

import iPhone from '../../../public/Iphone.png'
import Button from 'react-bootstrap/Button';
import Image from 'next/image'
import infoIcon from "../../../public/info_Icon.png";
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';

import { EditText, EditTextarea } from 'react-edit-text';
import { withAuthenticator } from "@aws-amplify/ui-react";
import { useState, useRef} from "react";
import { API, Storage } from "aws-amplify";
import { useRouter } from "next/router";
import { v4 as uuid } from "uuid";
import { createMessage } from "../../../src/graphql/mutations";



const initialState = { state: "" };

function Edit({ formData, setFormData }){
    var text = formData.preview_message +' '+ formData.hazard.protectiveaction[0].text +' ' +(formData.expiration_date != '' && new Date(formData.expiration_date).toLocaleDateString('en-US'))+'-' + (formData.expiration_time != '' && formData.expiration_time);
    const [count, setCount] = useState(text.length);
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
      const mystyle = {
        color: "white",
        backgroundColor: "DodgerBlue",
        padding: "10px",
        fontFamily: "Arial"
      };

    const [msg, setMsg] = useState(initialState);
  const { state } = msg;
  const router = useRouter();

  function onChange(e) {
    setMsg(() => ({
      ...msg,
      [e.target.name]: e.target.value,
    }));
  }

  async function createNewMsg() {
    if (!msgcontent) return;
    const id = uuid();
    msg.id = id;


    await API.graphql({
      query: createMessage,
      variables: { input: msg },
      authMode: "AMAZON_COGNITO_USER_POOLS",
    });

//router.push(`/msgs/${id}`);
  }
    return (
        <div>
            <Grid container spacing={1}>
            <Grid item xs={6}>
                    <h6 style={{
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"}}>Edit and Review Message</h6>
                      <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div >
              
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
                    <br></br>
                    <p align="centre"> {count} of 90 Characters Used  </p>
                    <br></br>
                    <br></br>
                    <button
                    type='button'
                    className='mb-4 bg-blue-600 text-white 
                 font-semibold px-8 py-2 rounded-lg'
                    onClick={createNewMsg}
                  >
                    Update message
                  </button>{" "}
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
export default withAuthenticator(Edit);