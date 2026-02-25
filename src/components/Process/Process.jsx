import React from "react";
import Heading from "../Heading/Heading";
import { PiPlant } from "react-icons/pi";
import { PiFactoryDuotone } from "react-icons/pi";
import { TiChartPie } from "react-icons/ti";
// import { GiStrikingSplinter } from "react-icons/gi";
import { SlBadge } from "react-icons/sl";
import {
  TbCircleDashedNumber1,
  TbCircleDashedNumber2,
  TbCircleDashedNumber3,
  TbCircleDashedNumber4,
} from "react-icons/tb";

const Process = () => {
  const renderSteps = steps.map((item) => {
    return (
      <div
        className={`flex-1 basic[300px] ${item.id % 2 === 0 ? "md:-mt-50" : ""}`}
      >
        <span
          className="flex items-center justify-center 
             w-20 h-20 rounded-full showed
             bg-zinc-800 text-white text-4xl font-bold
             outline outline-2 outline-offset-4 outline-zinc-800 mb-5"
        >
          {item.number}
        </span>

        <div className="flex item-center">
          <span
            className="flex items-center justify-center 
             w-12 h-10 rounded-full 
             bg-red-800 text-white text-2xl mr-3 bg-gradient-to-b from-orange-400 to-orange-500 text-white"
          >
            {item.icon}
          </span>

          <div>
            <h4>{item.title}</h4>
            <p>{item.para}</p>
          </div>
        </div>
      </div>
    );
  });

  return (
    <sction>
      <div className="mx-w-[1400px] mx-auto px-10 py-20">
        <div className="w-fit mr-auto">
          <Heading highlight="Our" heading=" Process" />
        </div>
        <div className="flex flex-wrap item-center justify-center mt-20 pt-50">
          {renderSteps}
        </div>
      </div>
    </sction>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    number: <TbCircleDashedNumber1 />,
    title: "Sourcing",
    para: "It is a long established fact that a render",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleDashedNumber2 />,
    title: "Manufaturing",
    para: "It is a long established fact that a jhsgj",
    icon: <PiFactoryDuotone />,
  },
  {
    id: 3,
    number: <TbCircleDashedNumber3 />,
    title: "Quality Control",
    para: "It is a long established fact that a Control.",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleDashedNumber4 />,
    title: "Quality Control",
    para: "It is a long established fact that a gfdgdfgdgd.",
    icon: <TiChartPie />,
  },
];
