import Left from "./Left";
import Right from "./Right";

const Hero = () => {
  return (
    <div className="max-w-7xl items-center justify-center min-w-5xl  ">
      <div className=" flex gap-6 p-6">
      <Left />
      <Right/>
    </div>
    </div>
  );
};

export default Hero;