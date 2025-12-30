import React from "react";

export const Candidatecardprops = (props) => {
  return (
    <div>
      <div className="col">
        <div id="card">
          <img src={props.image} alt="" />
          <div id="content" className="border-radius-bottom">
            <h5 className="text-center">
              <b>{props.name}</b>
            </h5>
            <hr />
            <p>
              <b>{props.name}</b> is a dedicated <b>{props.gender}</b>{" "}
              professional with <b>{props.year} years</b> of experience in the{" "}
              <b>{props.category} and election name is {props.ecategory}</b>.
            </p>
            <div className=" d-flex justify-content-between">
              {props.view}
              {props.update}
              {props.delete}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
