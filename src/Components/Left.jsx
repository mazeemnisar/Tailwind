import React from "react";

const Left = () => {
  return (
    <>
      <div className="flex-1 flex items-center h-full ">
      <div className="w-full h-full  bg-[#FFEDD5]  px-14 py-18">
        <h1 className="text-6xl font-bold mb-8 text-[#034835]">
          Your Future Begins
          <br />
          with a New
          <br />
          Opportunity
        </h1>

        <p className="w-full text-lg mb-14 text-[#5c5c5c]">
          Discover the newest job offers in your field. Our easy-to-use
          platform brings you closer to your next big career opportunity.
        </p>

        <div className="flex items-center gap-4 mb-32">
          <div className="flex-1 h-16 bg-white rounded-2xl border-2 border-[#e6e6e6] items-center px-5 flex  ">
            <span className="text-3xl text-[#005b46] mr-3">🔍︎</span>

            <input className="w-full border-none outline-none text-lg text-[#444] placeholder:text-[#aaaaaa]" type="text" placeholder="Search your job" />
          </div>

          <button className="w-40 h-16 rounded-2xl bg-[#005b46] text-white text-2xl font-normal" >Get Started</button>
        </div>

        <div className="flex gap-10 mb-20">
          <div>
            <h2 className="text-4xl text-[#005b46] mb-2.5">5k+</h2>
            <p className="text-xl text-[#303030]">Job Offers</p>
          </div>

          <div>
            <h2 className="text-4xl text-[#005b46] mb-2.5">1k+</h2>
            <p className="text-xl text-[#303030]" >Key Partner</p>
          </div>

          <div>
            <h2 className="text-4xl text-[#005b46] mb-2.5">150</h2>
            <p className="text-xl text-[#303030]">Personal Assistant</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Left;
