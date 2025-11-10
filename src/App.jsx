import React, { useState } from "react";
import ProgressBar from "./ProgressBar";

const EasyProgressBar = () => {
  const [progress, setProgress] = useState(0);

  const handleClick = (e) => {
    const barWidth = e.target.clientWidth;   // total width of bar
    const clickX = e.nativeEvent.offsetX;    // clicked point inside bar
    const newProgress = Math.round((clickX / barWidth) * 100); // convert to %
    setProgress(newProgress);
  };

  return (
    <>
      <ProgressBar />
    </>
  );
};

export default EasyProgressBar;
