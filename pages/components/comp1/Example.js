import React, { Component } from "react";
import ReactDOM from "react-dom";
//import { colourOptions } from "./color.js";
import data from './90charimport.json';
import { default as ReactSelect } from "react-select";
import { components } from "react-select";
//import "./styles.css";

const Option = (props) => {
  return (
    <div >
      <components.Option {...props}>
        <input
          type="checkbox"
          checked={props.isSelected}
          onChange={() => null}
        />{" "}
        <label>{props.label}</label>
      </components.Option>
    </div>
  );
};

export default class Example extends Component {
  constructor(props) {
   super(props);
    this.state = {
      optionSelected: null
    };
  }

  handleChange = (selected) => {
    /*this.setState({
      optionSelected: selected
    });*/
    //this.props.setFormData({ ...this.props.formData, protective_actions : selected});
  };
/*
 <ReactSelect
          options={colourOptions}
          isMulti
          closeMenuOnSelect={false}
          hideSelectedOptions={false}
          components={{
            Option
          }}
          onChange={this.handleChange}
          allowSelectAll={true}
          value={this.props.formData.protective_actions}
        />
        <span
        style={{width:"35rem"}}
        class="d-inline-block"
        data-toggle="popover"
        data-trigger="focus"
        data-content="Please selecet account(s)"
      >
       
        
        
      </span>
        */
  render() {
    return (
      
      <div>
        {this.props.formData.hazard.protectiveaction[0].text}
       
      </div>
    );
  }
}

