import React from "react";

export default function Button({ text, color = "black", children }) {
  const onClickHandler = (e) => {
    console.log(e);
    console.log(text);
  };
  return (
    <button onClick={onClickHandler} style={{ color: color }}>
      {text} - {color.toUpperCase()}
      {children}
    </button>
  );
}
