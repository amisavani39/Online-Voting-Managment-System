import React from "react";

export const Feedbackcardprops = (props) => {
  const contentStyle = {
    height: "100%",
    fontsize: "35px",
    textAlign: "center",
  };
  return (
    <div>
     <div className="col">
        <div className="cardfeedback">
          <img
            className="img-fluid flex-shrink-0 rounded-pill"
            src={props.image}
           
          />
          <h3>{props.name}</h3>
          <p>{props.message}</p>
          <p>{props.profession}</p>
        </div>
      </div>
    </div>
  );
};