import * as React from "react";

import { useState } from "react";
import { useEffect } from "react";
import Select from "react-select";
import data from "./360charimport.json";
import Image from "next/image";
import infoIcon from "../../../public/info_Icon.png";
import styles from "../../../styles/components.module.css";

export default function Hazard({ formData, setFormData }) {
  const [country, setCountry] = useState(null);
  const [lang, setLang] = useState(null);

  //sk -1 handle change event of the country dropdown
  const handleCountryChange = (obj) => {
    setCountry(obj);
    setLang(null);
    setFormData({
      ...formData,
      hazard_category: obj,
      hazard_types: obj["htype"],
    });
  };


  // handle change event of the language dropdown
  const handleLanguageChange = (obj) => {
    setLang(obj);
    setFormData({ ...formData, hazard_type_value: obj,impact_edit_text :"" });
  };
  // sk-1 handle change event of the  hazard radio value
  const handleHazardChange = (obj) => {
    var a = obj.currentTarget.id;
    setFormData({ ...formData, hazard_radio_value: obj.currentTarget.value,impact_edit_text :"" });
  };

  // generate the link when both dropdowns are selected
  useEffect(() => {
    if (country && lang) {
      //setLink(`https://www.${country.url}/search?q=Clue+Mediator&gl=${country.country_code}&hl=${lang.code}`);
    }
  }, [country, lang]);

  // above this code change

  return (
    <div>
      <div className={styles.hazardMainContainer}>
        <div className={styles.hazardContainer}>
          <div className={styles.hazardHeading}>
            <h7>What is the event/thing that precipitated the warning?</h7>
          </div>

          <div className={styles.hazardAndType}>
            <div className={styles.hazardType}>
              <label>
                Hazard Category:
                <div className="tooltip" style={{ padding: "0px 0 0 10px", margin: " 10px 0 0 0" }}>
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
                  styles={{ color: "white" }}
                  value={formData.hazard_category}
                  options={data}
                  onChange={handleCountryChange}
                  getOptionLabel={(x) => x.hcategory}
                  getOptionValue={(x) => x.country_code}
                />
              </label>
            </div>

            <div className={styles.hazard}>
              <label>
                Hazard Type:
                <div className="tooltip" style={{ padding: "0px 0 0 20px", margin: " 10px 0 0 0" }}>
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
                  placeholder="Select Type"
                  styles={{ color: "white" }}
                  value={formData.hazard_type_value}
                  options={formData.hazard_types}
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
                <div className="tooltip" style={{ marginLeft: ".5rem" }}>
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
            value="before"
            id="before"
            name="gender"
            checked={formData.hazard_radio_value === "before"}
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
            htmlFor="before"
          >
            About to happen
            </label>
              <input
                type="radio"
                value="after"
                id="after"
                name="gender"
                checked={formData.hazard_radio_value === "after"}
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
                htmlFor="after"
              >
               Is happening / Has happened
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
                value="before"
                id="before"
                name="gender"
                checked={formData.hazard_radio_value === "before"}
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
                htmlFor="before"
              >
                About to happen
                </label>
                </form>
            </div>
          </div>
        </div>
        <div className={styles.hazardPreview} textAlign="center">
            <label className={styles.messagePrev} text-align="center" style={{ fontSize: "20px", marginBottom: "2rem" }}>
              Message preview: 
            </label>
            <p
              type="text"
              rows={7}
              maxLength="180"
              className="masterText"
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
              {formData.message_from}
            </p>
            <p align="right">{formData.message_from.length}{` of 360 Charachter Used`}</p>
            </div>
      </div>
      </div>
      );
}
