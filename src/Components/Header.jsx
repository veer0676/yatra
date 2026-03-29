export default function Header()
{
    return(
        <div>
            <div className="h-16 p-3 shadow-sm flex justify-between items-center px-5">
                <div className="flex justify-between items-center">
                <img src="yatralogo.png"/>
                <h1>Yatra</h1>
                </div>
                <div className="p-2 m-3 rounded-lg bg-black text-white transition duration-300 ease-in-out hover:scale-105">
                    <button>Sign In</button>
                </div>
            </div>
        </div>
    );
}