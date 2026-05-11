import React, { useState } from "react";
import image from "../../../assets/agent-pending.png";
import useAuth from "../../../hooks/useAuth";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";


const BeARider = () => {
    const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const districts = useLoaderData();
  const [selectedRegion, setSelectedRegion] = useState("");
  const regions = [...new Set(districts?.map((d) => d.region))];
  const filteredDistricts = districts?.filter(
    (d) => d.region === selectedRegion
  );


  // ✅ HANDLE SUBMIT (MongoDB + Axios + SweetAlert2)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const riderData = {
      name: form.name.value,
      email: user?.email,
      license: form.license.value,
      region: form.region.value,
      district: form.district.value,
      nid: form.nid.value,
      phone: form.phone.value,
      bike: form.bike.value,
      registration: form.registration.value,
      about: form.about.value,
      status: "pending",
      createdAt: new Date(),
    };

    try {
      // loading
      Swal.fire({
        title: "Submitting...",
        text: "Please wait",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const { data } = await axiosSecure.post("/riders", riderData);

      if (data?.insertedId || data?.acknowledged) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Rider application submitted successfully",
          timer: 2000,
          showConfirmButton: false,
        });

        form.reset();
        setSelectedRegion("");
      } else {
        throw new Error("Insert failed");
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          error?.response?.data?.message ||
          "Something went wrong! Please try again.",
      });
    }
  };


  return (
    <div className="min-h-screen bg-[#f1f4f5] p-6">
      <div className="max-w-6xl mx-auto bg-white border rounded-3xl p-10 shadow-2xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-black mb-4">
            Be a Rider
          </h1>

          <p className="text-gray-400 max-w-2xl text-sm">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        <div className="border-b border-gray-800 mb-8"></div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-black mb-6">
              Tell us about yourself
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>

              {/* Name */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Your Name
                  </span>
                </label>

                <input
                  type="text" name="name"
                  defaultValue={user?.displayName}
                  placeholder="Your Name"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Driving License */}
              <div>
                <label className="label"> 
                  <span className="label-text text-gray-600 font-medium">
                    Driving License Number
                  </span>
                </label>

                <input
                  type="text"
                    name="license"
                  placeholder="Driving License Number"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Your Email
                  </span>
                </label>

                <input
                  type="email" name="email"
                  defaultValue={user?.email}
                  placeholder="Your Email"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Region */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Your Region
                  </span>
                </label>

                <select
                  name="region"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black focus:outline-none focus:border-lime-400"
                  onChange={(e) => setSelectedRegion(e.target.value)}
                >
                  <option disabled selected>
                    Select your Region
                  </option>

                  {regions?.map((region, index) => (
                    <option key={index} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              {/* District (FILTERED) */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Your District
                  </span>
                </label>

                <select name="district" className="input w-full bg-[#f1f4f5] border border-gray-300 text-black focus:outline-none focus:border-lime-400">
                  <option disabled selected>
                    Select your District
                  </option>

                  {filteredDistricts?.map((district, index) => (
                    <option key={index} value={district.district}>
                      {district.district}
                    </option>
                  ))}
                </select>
              </div>

              {/* NID */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    NID No
                  </span>
                </label>

                <input
                  type="text"
                  name="nid"
                  placeholder="NID"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Phone Number
                  </span>
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Bike */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Bike Brand Model and Year
                  </span>
                </label>

                <input
                  type="text"
                  name="bike"
                  placeholder="Bike Brand Model and Year"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* Registration */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Bike Registration Number
                  </span>
                </label>

                <input
                  type="text"
                  name="registration"
                  placeholder="Bike Registration Number"
                  className="input w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                />
              </div>

              {/* About */}
              <div>
                <label className="label">
                  <span className="label-text text-gray-600 font-medium">
                    Tell Us About Yourself
                  </span>
                </label>

                <textarea
                  name="about"
                  rows={3}
                  placeholder="Tell Us About Yourself"
                  className="textarea w-full bg-[#f1f4f5] border border-gray-300 text-black placeholder:text-gray-600 focus:outline-none focus:border-lime-400"
                ></textarea>
              </div>

              {/* Button */}
              <button className="btn w-full bg-[#CAEB66] text-black border-[#CAEB66] hover:bg-[#b8d65a]">
                Submit
              </button>
            </form>
          </div>

          {/* Image */}
          <div className="flex justify-center items-start">
            <img src={image} alt="Rider" className="w-full max-w-md" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default BeARider;