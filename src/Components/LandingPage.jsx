export default function LandingPage()
{
    return(
        <div className="flex flex-col items-center mx-56 gap-9 mt-16">
            <h1
            className="font-extrabold text-[50px] text-center"
            >
                <span className="text-[#A040FF]">Discover your Next Adventure with AI :</span> Personalized Itineraries at Your Fingertips</h1>
               <p className="text-xl text-gray text-center">Your personal trip planner and travel crator, creating custom itenraries tailored to your intrest and budget.</p>
               <button className="p-2 m-3 rounded-lg bg-black text-white transition duration-300 ease-in-out hover:scale-105">Get Started</button>
        
        </div>
    );
}