import { withAuthenticator } from "@aws-amplify/ui-react";
import { useState, useRef, React } from "react";
import Hazard from "./components/comp2/Hazard";
import Impact from "./components/comp2/Impact";
import Source from "./components/comp2/Source";
import Expiration from "./components/comp2/Expiration";
import Edit from "./components/comp2/Edit";
import ProtectiveAction from "./components/comp2/ProtectiveAction";
import Preview from "./components/comp2/Preview";
import Button from "@mui/material/Button";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { ToastContainer, toast } from "react-toastify";
import Image from 'next/image' //Importing image component
import nextArrow from "../public/nextArrow.svg"
import backArrow from "../public/backArrow.svg"
import "react-toastify/dist/ReactToastify.css";

const steps = [
  "Source",
  "Hazard Info",
  "Impact Statement",
  "Protective Action",
  "Expiration",
  "Edit & Review",
  "Preview"
];
var dupdata = [];

function GetStepContent(step) {
  // sk-1 Form Variables to hold the data when moving through steps
  const [formData, setFormData] = useState({
    message_from: "",
    hazard_category: "",
    hazard_radio_value: "",
    hazard_type_value: "",
    protective_actions: [],
    expiration_date: "",
    expiration_time: "",
    hazard_types: [],
    impact_edit_text :"",
    protective_actions_edit_text:"",
    final_text_edit:""
  });
  dupdata = formData;
  switch (step) {
    case 0:
      return <Source formData={formData} setFormData={setFormData} />;
    case 1:
      return <Hazard formData={formData} setFormData={setFormData} />;
    case 2:
      return <Impact formData={formData} setFormData={setFormData} />;
    case 3:
      return <ProtectiveAction formData={formData} setFormData={setFormData} />;
    case 4:
      return <Expiration formData={formData} setFormData={setFormData} />;
    case 5:
      return <Edit formData={formData} setFormData={setFormData} />;
    case 6:
        return <Preview formData={formData} setFormData={setFormData} />;
    default:
      throw new Error("Unknown step");
  }
}

function CreateMsg2({ props }) {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    if (
      (activeStep == 0 && dupdata.message_from == "") ||
      (activeStep == 1 &&
        (dupdata.hazard_category == "" ||
          dupdata.hazard_radio_value == "" ||
          dupdata.hazard_type_value == ""))
    ) {
      toast.error("Please Fill all fields", {
        position: toast.POSITION.TOP_RIGHT,
      });
    } else {
      setActiveStep(activeStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  /*
    const [post, setPost] = useState(initialState);
    const { title, content } = post;
    const router = useRouter();
   
  
    function onChange(e) {
      setPost(() => ({
        ...post,
        [e.target.name]: e.target.value,
      }));
    }
  
    async function createNewPost() {
      if (!title || !content) return;
      const id = uuid();
      post.id = id;
  
      await API.graphql({
        query: createPost,
        variables: { input: post },
        authMode: "AMAZON_COGNITO_USER_POOLS",
      });
      //router.push(`/posts/${id}`);
    }
   */
  return (
    <div className="bigContainer" style={{ margin: "2rem 1rem 0 1rem" }}>
      <div
        className="group-28"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        {
           
           activeStep != steps.length - 1 && (
            <div
          className="Lchar"
          style={{
            display: "flex",
            alignItems: "center",
            padding: "7px 50px 7px 50px",
            borderRadius: "5px",
            color: "white",
            backgroundColor: "#005287",
            fontWeight: "300",
          }}
        >
          <h1 style={{ fontSize: "1.3rem", fontWeight: 300, margin: 0 }}>
            360- Character WEA
          </h1>
        </div>
          )}
      </div>


      <div className="everythingContainer" style={{display:"grid", gridTemplateColumns:"5rem auto 5rem", height:"70vh"}}>
        <div className="BackStep" style={{alignSelf:"center", marginRight:"2rem"}}>
          {activeStep !== 0 && (
            <Button onClick={handleBack}>
              <Image src={backArrow} height={30} width={30} alt="Back Step" />
            </Button>
          )}
        </div>

        <div className="mainContent">
          {activeStep === steps.length ? (
            <div>
              <p>Thank you for your order.</p>
            </div>
          ) : (
            <div>{GetStepContent(activeStep)}</div>
          )}
        </div>

        <div className="NextStep" style={{alignSelf:"center", marginLeft:".5rem"}}>
          {activeStep != steps.length - 1 && (
            <Button onClick={handleNext}>
              <Image src={nextArrow} height={30} width={30} alt="Next Step"/>
            </Button>
          )}
        </div> 

      </div>
      <ToastContainer />
      {
      activeStep != steps.length - 1 && (
        <Stepper
        className="stepNav"
        activeStep={activeStep}
        sx={{ pt: 3, pb: 5 }}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
          )}
      
    </div>
  );
}

export default withAuthenticator(CreateMsg2);
