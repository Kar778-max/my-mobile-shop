import React from "react";
import "./Delet.scss";

const Delet = ({ onDelete }) => {
  return (
    <button className="clicDel" onClick={onDelete}>
      Ջնջել
    </button>
  );
};

export default Delet;