import React, { useState } from "react";
import Button from "../Button/Button";

const Events = () => {
  const [bg, setBg] = useState("red");
  const [text, setText] = useState("Click here");

  const changeColor = () => {
    setBg("green");
    setText("Changed!");
  };

  const back = () => {
    setBg("red");
    setText("weBack HomeColor now, Click here");
  };

  return (
    <section>
      <div
        style={{ backgroundColor: bg }}
        className="max-w-[1300px] max-auto p-10 pb-20"
      >
        <h2 style={{ color: "white", fontSize: 30 }}>
          -----onClick Events Handle by useState Hook-----
        </h2>
        <br />
        {/* <Button onClick={changeColor} content="Click" /> */}
        <button
          className="p-2 w-80 bg-gray-500 cursor-pointer"
          onClick={changeColor}
          onDoubleClick={back}
        >
          {text}
        </button>
      </div>
    </section>
  );
};

export default Events;
