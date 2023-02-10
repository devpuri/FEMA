import * as React from "react";
import Grid from "@mui/material/Grid";

import { useState } from "react";
import Button from "react-bootstrap/Button";
import { useEffect } from "react";
import Select from "react-select";
import data from "./data.json";
import { CardText } from "reactstrap";
import Image from "next/image";
import infoIcon from "../../../public/info_Icon.png";
import styles from "../../../styles/components.module.css"

export default function Hazard() {
  const [country, setCountry] = useState(null);
  const [lang, setLang] = useState(null);
  const [langList, setLangList] = useState([]);
  //const [link, setLink] = useState("");

  // handle change event of the country dropdown
  const handleCountryChange = (obj) => {
    setCountry(obj);
    setLangList(obj.languages);
    setLang(null);
  };

  const [buttonText, setButtonText] = useState(" ");

  // handle change event of the language dropdown
  const handleLanguageChange = (obj) => {
    setLang(obj);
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
    color: "#34517F",
    padding: "10px",
    width: "300px",
  };

  return (
    <div>
      <div className={styles.hazardHeading}>
        <h7>
          What is the event/thing that precipitated the warning?
        </h7>
      
      <div className="tooltip" style={{ marginLeft: "20px" }}>
        <Image style={{ width: "21px" }} src={infoIcon}></Image>
        <div className="tooltipText">
          NOTE: This is the text to include in the info box. It will likely be a
          short paragraph of guidance directing the user what to do next or
          things to consider while making message creation choices
        </div>
      </div>
      </div>
      <br></br>
      <br></br>
      <Grid className={styles.hazardMainContainer}>
        <Grid>
          <br></br>
          <br></br>
          <label>
            Hazard Type
            <div className="tooltip" style={{ margin: "0 0 5px 20px" }}>
              <Image style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
                NOTE: This is the text to include in the info box. It will
                likely be a short paragraph of guidance directing the user what
                to do next or things to consider while making message creation
                choices
              </div>
            </div>
            <br></br>
            <Select
              placeholder="Select Category"
              color="#34517F"
              styles={{ color: "#34517F" }}
              value={country}
              options={data}
              onChange={handleCountryChange}
              getOptionLabel={(x) => x.region}
              getOptionValue={(x) => x.country_code}
            />
          </label>
        </Grid>
        <Grid >
          <br></br>
          <br></br>
          <label>
            Hazard
            <div className="tooltip" style={{ margin: "0 0 5px 20px" }}>
              <Image style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
                NOTE: This is the text to include in the info box. It will
                likely be a short paragraph of guidance directing the user what
                to do next or things to consider while making message creation
                choices
              </div>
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
              value={lang}
              options={langList}
              onChange={handleLanguageChange}
              getOptionLabel={(x) => x.name}
              getOptionValue={(x) => x.code}
            />
          </label>
        </Grid>

        <Grid>
          <label text-align="center">Message preview: </label>

          <p
            className="masterText"
            type="text"
            rows={7}
            maxLength="180"
            placeholder="Start Building a messages with dropdowns"
            style={{
              width: "inherit",
              height: "218px",
              backgroundColor: "#E5E5E5",
              border: "none",
              padding: "1.5rem",
              borderRadius: ".5rem",
              boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
            }}
            spellCheck="true"
          >
            Sacramento County
          </p>
          <p align="right"> {`17 of 360 Characters Used `} </p>
          <Button primary onClick={() => sourcetochild(userValue)}>
            Save
          </Button>
          {/*<input type="button" value="Spell Check in a Dialog" onclick="$Spelling.SpellCheckInWindow('myTextArea')" />*/}

          {/*<Button primary onClick={() => sourcetochild(userValue)}>Save</Button>*/}
          {/*<input type="button" value="Spell Check in a Dialog" onclick="$Spelling.SpellCheckInWindow('myTextArea')" />*/}
        </Grid>
        <Grid >
          <label
            style={{
              fontSize: "1.1rem",
              color: "#34517F",
              textAlign: "center",
              padding: "1rem 0 0rem 0",
              display: "flex",
              margin: "-4rem 10px",
              flexDirection: "row",
            }}
          >
            The Hazard:
            <form style={{ margin: "-5px 30px" }}>
              <input type="radio" value="male" id="male" name="gender" />
              <label
                style={{
                  margin: "0px 10px",
                  padding: "9px 10px",
                  borderRadius: "5px",
                  border: "solid .2px",
                  borderColor: "#34517F",
                  color: "#34517F",
                  backgroundColor: "#fff",
                  fontSize: ".9rem",
                }}
                for="male"
              >
                Has happened
              </label>

              <input type="radio" value="female" id="female" name="gender" />
              <label
                style={{
                  margin: "0px 10px",
                  padding: "9px 10px",
                  borderRadius: "5px",
                  border: "solid .2px",
                  borderColor: "#34517F",
                  color: "#34517F",
                  backgroundColor: "#fff",
                  fontSize: ".9rem",
                }}
                for="female"
              >
                Is Happening
              </label>

              <input type="radio" value="female" id="female" name="gender" />
              <label
                style={{
                  margin: "0px 10px",
                  padding: "9px 10px",
                  borderRadius: "5px",
                  border: "solid .2px",
                  borderColor: "#34517F",
                  color: "#34517F",
                  backgroundColor: "#fff",
                  fontSize: ".9rem",
                }}
                for="female"
              >
                About to happen
              </label>
            </form>
          </label>
        </Grid>
      </Grid>
    </div>
  );
}
