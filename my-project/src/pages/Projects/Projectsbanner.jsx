import projectsbanner from "../../assets/projectbanner.png";

function Projectsbanner(){
    return(
        <>
                    {/* banner-section-start here */}
                    <div
                        className="bg-cover bg-center h-[500px] w-full flex align-items-center "
                        style={{ backgroundImage: `url(${projectsbanner})` }}
                    >
                        <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex justify-between items-center ">
                            {/* right-side-content-with-btns*/}
                            <div className="flex flex-col ">
                                <h1 className="md:text-6xl text-[2rem] md:tracking-wide font-semibold text-white pb-4 min-w-150">Our Projects</h1>
                                <p className="text-white pb-4  max-w-100 sm:max-w-150">Current developments with details, progress updates, and availability......</p>
                            </div>

                        </div>
        
        
                    </div>
                    {/* banner-section-end-here */}
        </>
    );
};
export default Projectsbanner;