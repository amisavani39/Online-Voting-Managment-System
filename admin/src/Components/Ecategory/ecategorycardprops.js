import React from "react";

export const Ecategorycardprops = (props) => {
  return (
    <tr>
      <th scope="row">{props.counter}</th>
      <td>{props.ename}</td>
      <td>{props.update}</td>
      <td>{props.delete}</td>
    </tr>
  );
};
