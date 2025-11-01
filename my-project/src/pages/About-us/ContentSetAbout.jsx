function ContentSetAbout(props){
      return(
        <>
        {/* container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 */}
    <div className=" flex-col">
        {/* content-section */}
        <div>      
            <h1 className=" text-2xl sm:text-4xl font-semibold pb-4 text-gray-800">{props.maninconth}</h1>
            <p className=" line-clamp-3">{props.subcont}</p>
        </div>
        {/* 2nd content set */}
        <div className="pt-4">      
            <h1 className=" text-2xl sm:text-4xl font-semibold pb-4 text-gray-800">{props.maninconth2}</h1>
            <p className=" line-clamp-3">{props.subcont2}</p>
        </div>

    </div>
        </>
      );

};
export default ContentSetAbout;