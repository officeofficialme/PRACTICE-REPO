import { useState } from "react";
import "./css/DualImage.css";

const DualImage = () => {
    const [mouse, setMouse] = useState({x:0, y:0})
    const showMaskingImage = (e:React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setMouse({
            x: e.clientX - rect.top,
            y: e.clientY - rect.top - 100
        })
        console.log(mouse)
    }
  return (
    <div className="dual-image" onMouseMove={showMaskingImage}>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZw6kCuPRwrdAZAUi4-IokarYslKLPAa2BHvjUzrNYag&s=10"
        className="image-front"
        style={{
    //       maskImage: `radial-gradient(
    //     circle 150px at ${mouse.x}px ${mouse.y}px,
    //     white 0%,
    //     white 100%,
    //     transparent 100%
    // )`
            maskPosition: `${mouse.x}px ${mouse.y}px`
        }}
        />
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFG2Qj9_Uz_SnXAzpAl62xL_ENZd_BhL1s0pFo22kNbg&s=10"
        className="image-back"
      />
    </div>
  );
};

export default DualImage;
