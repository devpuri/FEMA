import * as React from 'react';
import Grid from '@mui/material/Grid';

import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import  {  useEffect } from "react";
import Select from "react-select";
//import data from './data.json';
import data from './90charimport.json';
import { CardText } from 'reactstrap';
import Image from 'next/image'
import infoIcon from '../../../public/info_Icon.png'

export default function Hazard({ formData, setFormData }){
    const [country, setCountry] = useState(null);
  const [lang, setLang] = useState(null);
  //const [langList, setLangList] = useState([]);
  //const [link, setLink] = useState("");

  // handle change event of the country dropdown
  const handleCountryChange = (obj) => {
    setCountry(obj);
    //setLangList(obj['htype']);
    setLang(null);
    setFormData({ ...formData, hazard_type: obj,hazard_values: obj['htype'] });
    //setFormData({ ...formData, hazard_values: obj['htype'] });
  };

  const [buttonText, setButtonText] = useState(" ");
 
  // handle change event of the language dropdown
  const handleLanguageChange = (obj) => {
    setLang(obj);
    setFormData({ ...formData, hazard: obj });
  };
  // handle change event of the hazard radio
  const handleHazardChange = (obj) => {
    var a = obj.currentTarget.id;
    setFormData({ ...formData, hazard_radio_value : obj.currentTarget.value });
  };

  // generate the link when both dropdowns are selected
  useEffect(() => {
    if (country && lang) {
      //setLink(`https://www.${country.url}/search?q=Clue+Mediator&gl=${country.country_code}&hl=${lang.code}`);
    }
  }, [country, lang]);

  // above this code change
   
    const [value, setValue] = useState(null);

    const mystyle = {
      color: '#34517F',
      padding: '10px',
      width: '300px',
};

    return (
        <div>
        <br></br>
        <br></br>
        <h7 style={{textAlign:"center", fontSize:"1.4rem", color: '#34517F', padding:"0 0 0 5rem"}} >
        What is the event/thing that precipitated the warning?
        </h7>
        <div className='tooltip' style={{marginLeft:"20px"}}>
            <Image style={{width:"21px"}} src={infoIcon}></Image>
            <div className='tooltipText'>NOTE:  This is the text to include in the info box.  It will likely be a short paragraph of guidance directing the user what to do next or things to consider while making message creation choices</div>
          </div>
        <br></br>
        <br></br>
      <Grid container spacing={3}>
        <Grid item xs={7} sm={4}>
        <br></br>
        <br></br>
        <label>
        Hazard Type
        <div className='tooltip' style={{margin:"0 0 5px 20px"}}>
            <Image style={{width:"21px"}} src={infoIcon}></Image>
            <div className='tooltipText'>NOTE:  This is the text to include in the info box.  It will likely be a short paragraph of guidance directing the user what to do next or things to consider while making message creation choices</div>
          </div>
        <br></br>
        {/*
        <select style={mystyle} value={value} onChange={handleChange} data-live-search="true">
            <option selected disabled hidden>Select </option>
            <option value="Geophysical" >Geophysical</option>
            <option value="Atmospheric">Atmospheric</option>
            <option value="Wildlife">Wildlife</option>
            <option value="Technological">Technological</option>
            <option value="Law Enforcement">Law Enforcement</option>
            <option value="Public Health">Public Health</option>
            <option value="Public Safety">Public Safety</option>
        </select>
  */}
        <Select
          placeholder="Select Category"
          color="#34517F"
          styles={{color: '#34517F'}}
          value={formData.hazard_type}
          //value={country}
          options={data}
          onChange={handleCountryChange}
          getOptionLabel={x => x.hcategory}
          getOptionValue={x => x.country_code}
        />
    </label>

   
        </Grid>
        <Grid item xs={7} sm={4}>
          
        <br></br>
        <br></br>
        <label>
        Hazard 
        
        <div className='tooltip' style={{margin:"0 0 5px 20px"}}>
            <Image style={{width:"21px"}} src={infoIcon}></Image>
            <div className='tooltipText'>NOTE:  This is the text to include in the info box.  It will likely be a short paragraph of guidance directing the user what to do next or things to consider while making message creation choices</div>
          </div>
          <br></br>
        {/*<select style={mystyle} data-live-search="true">
            <option selected disabled hidden>Select </option>
            <option value="Albany" >Earthquake</option>
            <option value="Boston">Avalanche</option>
            <option value="New jersey">Flood</option>›
        </select>*/}
        <Select
          placeholder="Select Type"
          //value={lang}
          value={formData.hazard}
          options={formData.hazard_values}
          onChange={handleLanguageChange}
          getOptionLabel={x => x.name}
          getOptionValue={x => x.code}
        />
    </label>
    </Grid>
   
        <Grid item xs={6} sm={4} >
                    <label text-align= "center">Message preview: </label>
                  
                        <p className="masterText" 
                            type="text"
                            rows={7}
                            maxLength='180'
                            placeholder="Start Building a messages with dropdowns"
                            style={{ width: "inherit", 
                            height:"218px",
                            backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                            spellCheck="true"
                        >
                       Sacramento County 
                        </p>
                        <p align="right"> {`17 of 360 Characters Used `} </p>
                    <Button primary onClick={() => sourcetochild(userValue)}>Save</Button>
                    {/*<input type="button" value="Spell Check in a Dialog" onclick="$Spelling.SpellCheckInWindow('myTextArea')" />*/}
                   
                       
                    {/*<Button primary onClick={() => sourcetochild(userValue)}>Save</Button>*/}
                    {/*<input type="button" value="Spell Check in a Dialog" onclick="$Spelling.SpellCheckInWindow('myTextArea')" />*/}

                </Grid>
                <Grid item xs={12}>
                <label style={{fontSize: "1.1rem",
                color: "#34517F",
            textAlign:"center",
            padding:"1rem 0 0rem 0",
            display:"flex",
            margin:"-4rem 10px",
            flexDirection:"row",

            }} >
            The Hazard:
                <form style={{margin:"-5px 30px"}}>
                        <input type="radio" value="isHappend" id="isHappend" name="gender" checked ={formData.hazard_radio_value === 'isHappend'} onChange={handleHazardChange}/>
                        <label style={{ margin:"0px 10px",padding: "9px 10px",borderRadius: "5px",border: "solid .2px",borderColor: "#34517F",color: "#34517F",backgroundColor: "#fff",fontSize: ".9rem"}} for="isHappend">Has happened</label>
           
                        <input type="radio" value="isHappening" id="isHappening" name="gender" checked ={formData.hazard_radio_value === 'isHappening'} onChange={handleHazardChange}/>
                        <label style={{ margin:"0px 10px",padding: "9px 10px",borderRadius: "5px",border: "solid .2px",borderColor: "#34517F",color: "#34517F",backgroundColor: "#fff",fontSize: ".9rem"}} for="isHappening">Is Happening</label>
           
                        <input type="radio" value="aboutToHappen" id="aboutToHappen" name="gender" checked ={formData.hazard_radio_value === 'aboutToHappen'} onChange={handleHazardChange}/>
                        <label style={{ margin:"0px 10px",padding: "9px 10px",borderRadius: "5px",border: "solid .2px",borderColor: "#34517F",color: "#34517F",backgroundColor: "#fff",fontSize: ".9rem"}} for="aboutToHappen">About to happen</label>
                     </form>
            </label>
            </Grid>
      </Grid>
     
    </div>
    );
}