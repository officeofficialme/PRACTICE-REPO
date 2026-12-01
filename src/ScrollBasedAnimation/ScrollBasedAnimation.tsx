import "./css/ScrollBasedAnimation.css";

const ScrollBasedAnimation = () => {
  return (
    <div className="">
      <h1>Scroll Animation</h1>

      <section className="section z-10">
        <div className="box-left z-20"></div>
        <div className="box-right z-20"></div>

        <div className="welcome absolute z-10 bg-red-300 w-full h-full">
          <h1 className="text-center">Welcome to my HOME</h1>
        </div>
      </section>

      <section className="section z-40"></section>
      <section className="section z-40"></section>
      <section className="section z-40"></section>
      <section className="section z-40"></section>
    </div>
  );
};

export default ScrollBasedAnimation;
