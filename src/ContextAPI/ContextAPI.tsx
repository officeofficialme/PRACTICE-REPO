import { useContext, useRef } from "react";
import { DataShareContext } from "./context/DataShare";
import Home from "./Home";

const ContextAPI = () => {
  const context = useContext(DataShareContext);
  const inputRef = useRef<HTMLInputElement>(null);
  if (!context) {
    throw new Error("Context data not found");
  }

  const setNameToContext = () => {
    if (inputRef.current) {
      setName(inputRef.current.value)
    }
  };

  const { name, setName } = context;

  return (
    <div>
      <Home name="Akshay" />
      {name}
      <input type="text" ref={inputRef} onChange={() => setNameToContext()} />
      <button onClick={() => setNameToContext()}>Save to Context</button>
      <h1>Hello</h1>
      
    </div>
  );
};

export default ContextAPI;
