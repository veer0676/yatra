 import React, { useEffect, useState } from "react";
 import GooglePlacesAutocomplete from "react-google-places-autocomplete";
 import GoogleMapReact from 'google-map-react';
import Budget from "./Budget";
import People from "./People";

 export default function Createtrip() {
 const [place,setPlace]=useState();
 const [formData,setFormData]=useState([]);
 const handleInputChange=(name,value)=>
 {
  setFormData({
    ...formData,
    [name]:value,
  })
 }
 useEffect(()=>{
  console.log(formData);
 },[formData])


   return (
     <div className="lg:mx-56 sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10">
       <h2 className="font-bold text-3xl">Tell us your Travel Preference</h2>
       <p className="mt-3 text-gray-500 text-xl">
        Just provide some basic information and we will provide the best itinerary based on your preference.
      </p>

       <div className=" mt-14 w-full max-w-md flex flex-col gap-9">
         <h2 className="text-xl mt-3 font-medium">Where would you like to Travel?</h2>
         <input type="text" placeholder="Ex. Rishikesh" className="rounded-lg border-solid border-gray-900  px-3 w-2/4"
         onChange={(v)=>handleInputChange('travelLocation',v.target.value)}
         />
{/*          
            <GooglePlacesAutocomplete
           apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
           selectProps={{
              place,
            onChange:(v)=>{setPlace(v),handleInputChange("location",v)
             }
            }}
         />   */}
     </div>
     <div>
      <h2 className="text-xl my-3 font-medium">How many days?</h2>
      <input type="number" placeholder="eg..3" className="rounded-lg border-solid border-gray-900 py-2 px-3 w-2/4"
      onChange={(e)=>handleInputChange('noOfDays',e.target.value)}
      />
     </div>
      <div>
      <h2 className="text-xl my-3 font-medium">What's your budget?</h2>
      <div onClick={()=>handleInputChange('BudgetofTrip',item.title)}>
      <Budget />
      </div>
     </div>
      <div>
      <h2 className="text-xl my-3 font-medium">How many people are travelling?</h2>
      <div onClick={()=>handleInputChange('BudgetofTrip',item.title)}>
      <People />
      </div>
     </div>
     <div className="my-10 justify-end flex">
      <button className="p-2 m-3 rounded-lg bg-black text-white transition duration-300 ease-in-out hover:scale-105">Generate Trip</button>
 </div>
      </div>
 );
 }
