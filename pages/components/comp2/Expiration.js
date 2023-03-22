import * as React from 'react';
import Grid from '@mui/material/Grid';
import Button from 'react-bootstrap/Button';
import Calendar from 'react-calendar'
import TimePicker from "rc-time-picker";
import 'rc-time-picker/assets/index.css';

export default function Expiration({ formData, setFormData }){
    const mystyle = {
        color: "white",
        padding: "10px",
        background: "darkgray",
        fontFamily: "Arial",
        width: "500px"
    };
    const [time,setTime] = React.useState();
    const messageStyle = {
        fontSize: '1.5rem',
        color: '#34517F',
        margin:"1rem"
    }
    const onChangeDate = e => {
        const newDate = new Date(e);
        setFormData({ ...formData, expiration_date : newDate});
      };
      const onChange = e => {
        setFormData({ ...formData, expiration_time : e==null?'':e.format('LT') });
        setTime(e==null?'':e.format('LT'))
      };

      const onClickPrimary = e =>{
        setFormData({ ...formData, expiration_time : '',expiration_date : ''});
        setTime('');

      }
    function charCount(){

        var text = formData.message_from +' '+ formData.impact_edit_text +' ' +formData.protective_actions_edit_text+' '+(formData.expiration_date != '' && new Date(formData.expiration_date).toLocaleDateString('en-US'))+'-' + (formData.expiration_time != '' && formData.expiration_time);
        var charLength = text.length;
      return charLength;

    }
   
    return (
        <div>
            <h6 style={messageStyle}>When does this message expire?</h6>
           
          
            <Grid container spacing={3}>

                <Grid item xs={8}>
                    <br></br>
                    <br></br>
                    
                    <div >
                        <Calendar style={{borderRadius:"2rem"}} onChange={(e)=>onChangeDate(e)} value={formData.expiration_date}  />
                    </div>
                    {/* <input type="time" id="time" value={formData.expiration_time} onChange={(e)=>onChangeTime(e)} /> */}
                    <div>
                    <p>Selected Time: {time || '-'}</p>
      <TimePicker
        placeholder="Select Time"
        use12Hours
        showSecond={false}
        focusOnOpen={true}
        format="hh:mm A"
        onChange={onChange}
      />
      <Button variant="primary" onClick = {onClickPrimary}>Clear Date and Time</Button>{ ' '}
                    </div>

                    <br></br>
                </Grid>

                <Grid item xs={4}>
                    <label>Message preview: </label>
                    <p className="masterText" 
                            type="text"
                            rows={7}
                            maxLength='550'
                            style={{ width: "inherit", 
                            fontSize:".9em",
                            height:"218px",
                            backgroundColor:"#E5E5E5", border:"none", padding:"1.5rem", borderRadius:".5rem", boxShadow: '-3px 5px 6px -2px rgba(0,0,0,0.30)', }}
                            spellCheck="true"
                        >

                      {formData.message_from} {formData.impact_edit_text} {formData.protective_actions_edit_text} {formData.expiration_date != '' && new Date(formData.expiration_date).toLocaleDateString('en-US')}-{formData.expiration_time != '' && formData.expiration_time}
                        </p>
                        <p align="right"> {charCount()} of 360 Characters Used</p>
                </Grid>
            </Grid>
        </div>
    );
}