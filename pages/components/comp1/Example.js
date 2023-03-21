import React, { Component } from "react";
import { components } from "react-select";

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
      textvalue: null
    };
      if(this.props.formData.hazard.protectiveaction[0].text == ''){
        this.state.textvalue = 'No Template Available';
      }else{
        this.state.textvalue = this.props.formData.hazard.protectiveaction[0].text;
      }
    
  }
  handleChange = (selected) => {
    this.setState({
      textvalue: selected.value
    });
  };
  
/*
  handleChange = (selected) => {
    this.setState({
      optionSelected: selected
    });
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
          options={colourOptions}
          isMulti
          closeMenuOnSelect={false}
          hideSelectedOptions={false}
          components={{
            Option
          }}
          onChange={this.handleChange}
          allowSelectAll={true}
          value={this.state.optionSelected}
        />
      </span>
    );
  }*/
  render() {
    return (
      <div>
      <input name="myInput" value = {this.state.textvalue} onChange={this.handleChange}/>
      </div>
    );
  }
}

