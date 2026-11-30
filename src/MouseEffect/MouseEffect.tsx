import { useState } from "react";
import { SmokeyFluidCursor } from "react-smokey-fluid-cursor";
import DualImage from "./DualImage";

const MouseEffect = () => {
  return (
    <div>
      <SmokeyFluidCursor />
      Mouse Effect
      <DualImage />
    </div>
  );
};

export default MouseEffect;
