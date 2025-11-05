import React from "react";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Footer = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Subscribing....");
    const formData = new FormData(event.target);

    formData.append("access_key", "cd6528c1-7d95-4055-91b4-7025e69fa704");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Yay! Subscribing you... Thanks for joining us!");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
      setResult("");
    }
  };
  return (
    <>
      <div
        className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
        id="Footer"
      >
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-start">
          <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <img src={assets.logo_dark} alt="" />
            <p className="text-gray-400 mt-4">
              We specialize in creating modern, responsive, and user-friendly
              websites that help your business grow online. Let’s turn your
              ideas into a digital reality.
            </p>
          </div>
          <div className="w-full md:w-1/5 mb-8 md:mb-0">
            <h3 className="text-white text-lg font-bold mb-4">Company</h3>
            <ul className="flex flex-col gap-2 text-gray-400">
              <a href="#Header" className="hover:text-white">
                Home
              </a>
              <a href="#About" className="hover:text-white">
                About us
              </a>

              <a href="#Contact" className="hover:text-white">
                Contact us
              </a>

              <a href="#Header" className="hover:text-white">
                Privacy policy
              </a>
            </ul>
          </div>
          <div className="w-full md:w-1/3">
            <h3 className="text-white text-lg font-bold mb-4">
              Subscribe to our newsletter
            </h3>
            <p className="text-gray-400 mb-4 max-w-80">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
                          <form onSubmit={onSubmit}>

            <div className="flex gap-2">
                <input
                  type="email"
                  name="Email"
                  id=""
                  placeholder="Enter your email"
                  className="p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto"
                />{""}
                <button className="py-2 px-4 rounded bg-blue-500 text-white">
                  {result ? result : "Subscribe"}
                </button>
            </div>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500">
          Copyright © 2025 RealEstate. All Rights Reserved.
        </div>
      </div>
    </>
  );
};

export default Footer;
