import React from "react";

const right = () => {
  return (
    <>
      <div className="w-1/2   bg-[#005b46] flex justify-center items-center relative">
        <div className="w-3/4 h-11/12 relative">
          <img className="w-full h-full object-cover rounded-2xl"
            src="https://img.freepik.com/free-photo/high-angle-man-looking-tablet-outdoors_23-2148682681.jpg"
            alt=""
          />
          <div className="absolute top-12 -left-14 w-80 bg-white rounded-2xl px-6 py-5 flex items-center gap-4 border-4 border-[#005b46] shadow-xl">
            <div className="w-10 ">
                <img src="https://cdn-icons-png.flaticon.com/512/2345/2345130.png" alt="" />
            </div>

            <div>
              <h3 className="text-2xl text-[#232323] mb-1.5">500+ Job Vacancy</h3>
              <p className="text-xl text-[#8d8d8d]">Hiring Now</p>
            </div>
          </div>
          <div className="absolute -right-16 bottom-40 w-80 h-30 bg-white rounded-2xl px-7 py-6 border-4 border-[#005b46]  shadow-xl;  ">
            <h3 className="text-xl text-[#232323] mb-4">50k+ Member Active</h3>

            <div className="flex">
                <img className="w-10 h-10 rounded-full border-2 border-white -ml-3 " src="https://c8.alamy.com/comp/3DFA2YJ/portrait-of-yawning-bearded-man-3DFA2YJ.jpg" alt="" />
              <img className="w-10 h-10 rounded-full border-2 border-white -ml-3"
                src="https://www.shutterstock.com/image-photo/happy-confident-portrait-black-man-260nw-2591740997.jpg"
                alt=""
              />

              <img className="w-10 h-10 rounded-full border-2 border-white -ml-3" src="https://thumbs.dreamstime.com/b/young-latin-american-man-portrait-close-up-69958693.jpg" alt="" />

              <img className="w-10 h-10 rounded-full border-2 border-white -ml-3" src="https://c8.alamy.com/comp/3D1CAFR/serious-african-man-posing-seated-in-modern-living-room-3D1CAFR.jpg" alt="" />
            </div>
          </div>
          <div className="absolute -right-16 bottom-8 w-80 bg-white rounded-2xl p-7 border-4 border-[#005b46] shadow-xl ">
            <p className="text-xl leading-6 text-[#232323]">Trusted by over 1200+ companies</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default right;
