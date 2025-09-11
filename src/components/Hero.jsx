import shoeImage from "../assets/imgs/shoe_image.png";
import brandIcon1 from "../assets/imgs/amazon.png";

const Hero = () => {
  return (
    <>
      <main className="flex items-center max-w-[1280px] mx-auto h-[calc(100vh-72px)]">
          <div className=" ">
            <h1 className="font-semibold text-8xl leading-[102px]">
            YOUR FEET DESERVE THE BEST
            </h1>
            <p className="font-semibold text-gray-500">
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.
            </p>

            <div className="gap-16px my-24px">
              <button className="bg-red-600 text-white">Shop Now</button>
              <button className="bg-gray-400 text-white">Category</button>
            </div>

            <div>
              <p className="text-sm mb-8px">Also availavble on </p>
                <img src={brandIcon1} alt="" />
            </div>
          </div>

           <div className="">
             <img src={shoeImage} alt="" />
           </div>

        </main>
    </>
  );
};

export default Hero;
