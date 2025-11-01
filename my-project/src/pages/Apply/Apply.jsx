
import applybanner from "../../assets/appybanner.png";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Apply = () => {
    // initializing navigate hoook
    const navigate = useNavigate();
    //  states for the filter and search form
    const [properties, setProperties] = useState([]); // all data collected and set into this properties
    const [filteredProperties, setFilteredProperties] = useState([]); // get overall filtred output
    const [searchType, setSerchType] = useState("rent");   // get search type data
    const [searchLocation, setLocation] = useState(" ");       // get location data

    //  fetching data form the properties.json file
    useEffect(() => {
        fetch("/properties.json")
            .then((res) => res.json())
            .then((data) => {
                console.log("Fetched data:", data);
                setProperties(data);
                setFilteredProperties(data); // initially show all
            });
    }, []);
    //  handling the filter form sumbmit function .....
    const handleFilter = (e) => {
        e.preventDefault();
        console.log("Filtering by:", searchType, searchLocation);
        const filtered = properties.filter((property) => {
            return (
                (searchType ? property.type.toLowerCase().trim() === searchType.toLowerCase().trim() : true) &&
                (searchLocation ? property.location.toLowerCase().includes(searchLocation.toLowerCase().trim()) : true)
            );
        });
        console.log(filtered);
        setFilteredProperties(filtered);
    };

    return (
        <>
            {/* search form section */}
            <div
                className="relative bg-cover bg-center min-h-screen flex items-center justify-center px-4"
                style={{ backgroundImage: `url(${applybanner})` }}
            >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl w-full max-w-4xl p-8 sm:p-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-10">
                        Choose Your Property
                    </h2>
                    {/* form set */}
                    <form onSubmit={handleFilter}>
                        {/* input fields and selection section */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-white">
                            {/* Choose Type (Dropdown) */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Choose Type
                                </label>
                                <select
                                    onChange={(e) => { setSerchType(e.target.value) }}
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none text-gray-100 appearance-none cursor-pointer"

                                >
                                    <option value="Rent" className="bg-white text-gray-900">
                                        rent
                                    </option>
                                    <option value="Buy" className="bg-white text-gray-900">
                                        buy
                                    </option>
                                    <option value="Lease" className="bg-white text-gray-900">
                                        lease
                                    </option>
                                </select>
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Location
                                </label>
                                <input
                                    onChange={(e) => setLocation(e.target.value)}
                                    type="text"
                                    placeholder="Velachery, Chennai"
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none placeholder-gray-300"
                                />
                            </div>

                            {/* Min Price */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Minimum Price
                                </label>
                                <input
                                    type="text"
                                    placeholder="$42154"
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none placeholder-gray-300"
                                />
                            </div>

                            {/* Max Price */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Maximum Price
                                </label>
                                <input
                                    type="text"
                                    placeholder="$874512"
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none placeholder-gray-300"
                                />
                            </div>

                            {/* Min Bed */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Minimum Bed
                                </label>
                                <input
                                    type="number"
                                    placeholder="4"
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none placeholder-gray-300"
                                />
                            </div>

                            {/* Max Bed */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-200">
                                    Maximum Bed
                                </label>
                                <input
                                    type="number"
                                    placeholder="10"
                                    className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-400 focus:border-green-400 outline-none placeholder-gray-300"
                                />
                            </div>
                        </div>

                        {/* Search Button */}
                        <div className="flex justify-center mt-10">
                            <button
                                type="submit"
                                className="bg-[#62A938] hover:bg-[#4F8C2E] text-white font-semibold text-lg px-20 py-2 rounded-md transition-all"
                            >
                                Search
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex justify-between items-center">
                {/* search result here */}
                <div className="flex flex-wrap gap-8 p-6 justify-center items-center ">
                    {filteredProperties.map((property) => (

                        <div key={property.id}
                            className="flex-col gap-2 bg-black hover:scale-110 transition-all duration-300 hover:shadow-xl/30 rounded-[14px] "
                            onClick={() => { navigate(`/Properties/${property.id}`) }} 
                        >    
                            <div>
                                <img src={property.image} alt={property.location} className="w-70 h-40 object-fit rounded-lg " />
                            </div>

                            <div className="pt-4 pb-6 pl-5">
                                <h3 className="text-white text-xl pb-2">{property.location}</h3>
                                <div className="flex gap-2 ">
                                    <p className="text-gray-200" >Type: {property.type}</p>
                                    <p className="text-gray-200">Bedrooms: {property.bedrooms}</p>
                                </div>

                                <p className="text-white  ">Amount: ₹{property.amount}</p>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};


export default Apply;