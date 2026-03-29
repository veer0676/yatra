export default function Hero()
{
    return(
        <div className=" flex flex-col items-center gap-6 mt-16 mx-4 sm:mx-10 md:mx-32 lg:mx-56">
            <h1
            className="font-extrabold text-[50px] text-center"
            >
                <span className="text-[#A040FF]">Discover your Next Adventure with AI :</span> Personalized Itineraries at Your Fingertips</h1>
               <p className="text-xl text-gray text-center">Your personal trip planner and travel crator, creating custom itenraries tailored to your intrest and budget.</p>
               <button className="p-2 m-3 rounded-lg bg-black text-white transition duration-300 ease-in-out hover:scale-105">Get Started</button>
        
        </div>
    );
}