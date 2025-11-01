import datacount from "../../assets/datacount.png";

function Datacounts() {

    const data = [
        { id: 1, count: 26, detail: " Years in Business" },
        { id: 2, count: 5, detail: " Dedicated Team Members" },
        { id: 3, count: "£10M", detail: " Of Assets Under Management" },
        { id: 4, count: "100’s", detail: " Of Satisfied Tenants" },
    ];
    const dataCount = [];
    data.forEach((item) => {
        dataCount.push(
            <div className="flex flex-col " key={item.id}>
                <h4 className="text-white text-3xl font-mono font-semibold pb-2">{item.count}</h4>
                <p className="text-white">{item.detail}</p>
            </div>

        )
    });

    return (
        <>
            {/* banner-section-start here */}
            <div
                className="bg-cover bg-center h-fit w-full flex align-items-center "
                style={{ backgroundImage: `url(${datacount})` }}
            >
                <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20  ">
                    {/* right-side-content-with-btns*/}
                    <div className="flex flex-col sm:flex-row gap-2 flex-wrap items-start sm:justify-between sm:items-center py-20">
                        {dataCount}
                    </div>

                </div>


            </div>

        </>
    );
};
export default Datacounts;