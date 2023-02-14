import React, { Component } from "react";
import ReactDOM from "react-dom";
import { colourOptions } from "./color.js";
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
      optionSelected: null,
      newOptions:[]
    };

    
  }
  // sk-1 getting data from form/flow variables and filtering data according to hazard step values
  getData(){
    
    var data =[]
    for(let t = 0; t <  this.props.formData.hazard_type_value.protectiveaction.length; t++){
      const c = this.props.formData.hazard_type_value.protectiveaction[t];
      if(c.timing == this.props.formData.hazard_radio_value){
        data.push({value: c.text, label: c.text})
      }
      
    }
    this.setState({newOptions : data})

  }
  componentDidMount(){
    this.getData()
  }
  // sk-1 handle change event of the protective actions and setting formdata/flow variables
  handleChange = (selected) => {
    this.props.setFormData({ ...this.props.formData, protective_actions : selected});
  };
  
  
  render() {
    return (
      <span
        style={{width:"35rem"}}
        class="d-inline-block"
        data-toggle="popover"
        data-trigger="focus"
        data-content="Please selecet account(s)"
      >
        
        
        <ReactSelect
          options={this.state.newOptions}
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
      </span>
    );
  }
}

