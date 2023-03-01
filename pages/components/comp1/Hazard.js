import * as React from "react";
import Grid from "@mui/material/Grid";

import { useState } from "react";
import Button from "react-bootstrap/Button";
import { useEffect } from "react";
import Select from "react-select";
import data from "./90charimport.json";
import { CardText } from "reactstrap";
import Image from "next/image";
import infoIcon from "../../../public/info_Icon.png";
import styles from "../../../styles/components.module.css";

export default function Hazard({ formData, setFormData }) {
  const [country, setCountry] = useState(null);
  const [lang, setLang] = useState(null);
  //const [langList, setLangList] = useState([]);
  //const [link, setLink] = useState("");

  // handle change event of the country dropdown
  const handleCountryChange = (obj) => {
    setCountry(obj);
    //setLangList(obj.languages);
    setLang(null);
    setFormData({ ...formData, hazard_type: obj, hazard_values: obj["htype"] });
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
    setFormData({ ...formData, hazard_radio_value: obj.currentTarget.value });
  };
  // generate the link when both dropdowns are selected
  useEffect(() => {
    if (country && lang) {
      //setLink(`https://www.${country.url}/search?q=Clue+Mediator&gl=${country.country_code}&hl=${lang.code}`);
    }
  }, [country, lang]);

  // above this code change

  const [value, setValue] = useState(null);

  return (
    <div>
      <div className={styles.hazardMainContainer}>
        <div className={styles.hazardContainer}>
          <div className={styles.hazardHeading}>
            <h6>
            What is the threat, hazard, or event that is leading to this alert/warning being issued?
            </h6>
          
          {/* <div className="tooltip" style={{ marginLeft: "20px" }}>
            <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
            <div className="tooltipText">
              NOTE: This is the text to include in the info box. It will likely be a
              short paragraph of guidance directing the user what to do next or
              things to consider while making message creation choices
=======
            <div className={styles.hazardHeading}>
              <h7>
                What is the threat, hazard, or event that is leading to this
                alert/warning being issued?
              </h7>

              {/* <div className="tooltip" style={{ marginLeft: "20px" }}>
              <Image alt = "N/A" style={{ width: "21px" }} src={infoIcon}></Image>
              <div className="tooltipText">
                NOTE: This is the text to include in the info box. It will likely be a
                short paragraph of guidance directing the user what to do next or
                things to consider while making message creation choices
              </div>
            </div> */}
            </div>

          <div className={styles.hazardAndType}>
            <div className={styles.hazardType}>
              <label>
                Hazard Category
                <div className="tooltip" style={{ margin: "0 0 5px 20px" }}>
                  <Image
                    alt="N/A"
                    style={{ width: "21px" }}
                    src={infoIcon}
                  ></Image>
                  <div className="tooltipText">
                    NOTE: Select a Hazard Category to filter the Hazards list
                  </div>
                </div>
                <br></br>
                <Select
                  placeholder="Select Category"
                  color="#34517F"
                  styles={{ color: "#34517F" }}
                  value={formData.hazard_type}
                  options={data}
                  onChange={handleCountryChange}
                  getOptionLabel={(x) => x.hcategory}
                  getOptionValue={(x) => x.country_code}
                />
              </label>
            </div>

            <div className={styles.hazard}>
              <label>
                Hazard
                <div className="tooltip" style={{ margin: "0 0 5px 20px" }}>
                  <Image
                    alt="N/A"
                    style={{ width: "21px" }}
                    src={infoIcon}
                  ></Image>
                  <div className="tooltipText">
                    NOTE: Select the Hazard that represents the event that is
                    leading to this alert/warning being issued
                  </div>
                </div>
                <br></br>
                <Select
                  placeholder="Select Hazard"
                  value={formData.hazard}
                  options={formData.hazard_values}
                  onChange={handleLanguageChange}
                  getOptionLabel={(x) => x.name}
                  getOptionValue={(x) => x.code}
                />
              </label>
            </div>
          </div>

          <div className={styles.hazardTime}>
            <div className={styles.hazardTimeMainLabel}>
              <div className={styles.HazardTimeHeading}>The Hazard:
                <div className="tooltip" style={{marginLeft:"1rem"}}>
                  <Image
                    alt="N/A"
                    style={{ width: "21px" }}
                    src={infoIcon}
                  ></Image>
                  <div className="tooltipText">
                    NOTE: Select the Hazard timing
                  </div>
                </div>
                </div>
                <form>
                  <input
                    type="radio"
                    value="isHappend"
                    id="isHappend"
                    name="gender"
                    checked={formData.hazard_radio_value === "isHappend"}
                    onChange={handleHazardChange}
                  />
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
                    htmlFor="isHappend"
                  >
                    Has happened
                  </label>

                  <input
                    type="radio"
                    value="isHappening"
                    id="isHappening"
                    name="gender"
                    checked={formData.hazard_radio_value === "isHappening"}
                    onChange={handleHazardChange}
                  />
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
                    htmlFor="isHappening"
                  >
                    Is Happening
                  </label>

                  <input
                    type="radio"
                    value="aboutToHappen"
                    id="aboutToHappen"
                    name="gender"
                    checked={formData.hazard_radio_value === "aboutToHappen"}
                    onChange={handleHazardChange}
                  />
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
                    htmlFor="aboutToHappen"
                  >
                    About to happen
                  </label>
                </form>
            </div>
          </div>
        </div>

        <div className={styles.hazardPreview} textAlign="center">
          <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px", marginBottom: "2rem" }}>
              Message preview:{" "}
            </label>
          <p
            type="text"
            rows={7}
            maxLength="180"
            className="full_height_Width"
            placeholder="Start Building a messages with dropdowns"
            style={{
              width: "485px",
              height: "218px",
              backgroundColor: "#E5E5E5",
              border: "none",
              padding: "1.5rem",
              borderRadius: ".5rem",
              boxShadow: "-3px 5px 6px -2px rgba(0,0,0,0.30)",
            }}
          >
           {formData.preview_message}
          </p>
          <p align="right">{formData.preview_message.length} {` of 90 Characters Used `} </p>

        </div>
      </div>
    </div>
  );
}
