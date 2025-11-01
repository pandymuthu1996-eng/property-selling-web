import { useState, useEffect } from "react";
import { Search, MapPinHouse, ListCheck, FolderDot, BookMarked } from 'lucide-react';
import notimg from "../../assets/notimg.png";
import { useNavigate } from "react-router-dom";

function Projectsdata() {
    const navigate = useNavigate();

    const [completed, setCompleted] = useState([]);
    const [ongoing, setOngoing] = useState([]);
    const [future, setFuture] = useState([]);

    useEffect(() => {

        fetch("/properties.json")
            .then((res) => (res.json()))
            .then((data) => {
                console.log(data);
                const compprojects = data.filter((item) => (item.status === "completed"));
                setCompleted(compprojects);
                console.log(compprojects);
                const ongoingprojects = data.filter((item) => (item.status === "ongoing"));
                setOngoing(ongoingprojects);
                console.log(ongoingprojects);
                const futureprojects = data.filter((item) => (item.status === "future"));
                setFuture(futureprojects);
                console.log(futureprojects);

            })
            .catch((err) => console.log(err.message))
    }, []);

    const [activetab, setactivetab] = useState("completed");

    const getActiveProjects = () => {
        if (activetab === "completed") return completed;
        if (activetab === "ongoing") return ongoing;
        if (activetab === "future") return future;
        return [];
    };

    const activeresult = getActiveProjects();
    return (
        <>

            <div className="">
                <div className="flex gap-2 mb-6 bg-gray-200 py-2">
                    <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex flex-block">
                        <div className=" flex flex-block  flex-wrap bg-gray-300 gap-2 p-2 rounded-md">
                            <button
                                onClick={() => setactivetab("completed")}
                                className={` flex gap-2 px-4 py-2 rounded-md transition-all duration-300 ease-in-out ${activetab === "completed" ? "bg-green-600 text-white shadow-lg" : "bg-white"}`}
                            ><span><ListCheck /></span><span className="hidden md:inline">Completed Project</span></button>
                            <button
                                onClick={() => setactivetab("ongoing")}
                                className={`flex gap-2 px-4 py-2 rounded-md transition-all duration-300 ease-in-out ${activetab === "ongoing" ? "bg-green-600 text-white shadow-lg" : "bg-white"}`}
                            ><span><FolderDot /></span><span className="hidden md:inline">Ongoing Project</span></button>
                            <button
                                onClick={() => setactivetab("future")}
                                className={`flex gap-2 px-4 py-2 rounded-md transition-all duration-300 ease-in-out ${activetab === "future" ? "bg-green-600 text-white shadow-lg" : "bg-white"}`}
                            ><span><BookMarked /></span><span className="hidden md:inline">Future Project</span></button>
                        </div>
                    </div>
                </div>

                {/* project list data form the active tabs */}

                {activeresult.length > 0 ? (<div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
                    <h2 className="flex gap-3"> <span className="text-3xl font-medium text-gray-700 flex pb-4 "> Properties </span><span className="text-2xl font-medium text-gray-700">({activeresult.length})</span></h2>
                    <div className="flex flex-wrap gap-6 ">
                        {activeresult.map((item) => (
                            <div key={item.id} className="pb-2 w-80 hover:bg-gray-200" onClick={() => { navigate(`/Properties/${item.id}`) }}>
                                <div className="">
                                    {item.image ? <img src={item.image} alt="" className="h-60" /> : <img src={notimg} alt="" />}
                                </div>
                                <div className="flex gap-2 pt-2 pl-4 ">
                                    <MapPinHouse />
                                    <p>{item.location}</p>
                                </div>
                                <div className="flex gap-4 pl-4 pb-4">
                                    <p>{item.type}</p>
                                    <p>Rooms  <span className="font-medium">{item.bedrooms}</span></p>
                                    <p>Amount <span className="font-medium">{item.amount}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
                ) : (<p>No properties found.</p>)}
            </div>
        </>
    );
};
export default Projectsdata;