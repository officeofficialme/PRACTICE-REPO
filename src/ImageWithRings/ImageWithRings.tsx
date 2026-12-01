
import "./css/ImageWithRings.css";

const ImageWithRings = () => {

  
  return (
    <div className="planet">
      <div className="ring ring-1 ring-back-1">
        <div></div>
      </div>
      <div className="ring ring-1 ring-front-1">
        <div></div>
      </div>

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZw6kCuPRwrdAZAUi4-IokarYslKLPAa2BHvjUzrNYag&s=10"
        className="planet-image"
        />
      <div className="ring ring-2 ring-back-2">
        <div></div>
      </div>
      <div className="ring ring-2 ring-front-2">
        <div></div>
      </div>

    </div>
  );
};

export default ImageWithRings;
