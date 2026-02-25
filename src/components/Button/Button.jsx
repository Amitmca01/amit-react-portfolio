import React from "react";

const Button = (props) => {
  return (
    <div>
      <button className="mt-8 bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 cursor-pointer hover:to-orange-600 transition-all duration-300">
        {props.content}
      </button>
    </div>
  );
};

export default Button;
