
import "./css/ImageWithRings.css";

const ImageWithRings = () => {

    // const RingsToBorder = () => {
        const rings = document.querySelectorAll<HTMLElement>('.ring');
        // console.log(rings)
        rings.forEach(ring => {
            console.log(ring)
            ring.style.height = "310px"
            ring.style.width = "310px"
            ring.style.top = "45px"
            ring.style.left = "25px"
            ring.style.border = "none"
            ring.style.zIndex = "0"
        })
    // }

  return (
    <div className="planet">
      <div className="ring ring-back-1"></div>
      <div className="ring ring-front-1"></div>

      <img
    //   onMouseEnter={() => RingsToBorder()}
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZw6kCuPRwrdAZAUi4-IokarYslKLPAa2BHvjUzrNYag&s=10"
        className="planet-image"
      />
      <div className="ring ring-back-2"></div>
      <div className="ring ring-front-2"></div>

    </div>
  );
};

export default ImageWithRings;
