"use client"
export default  function Home1(){

    return(
        <>
        <div className="bg-blue-600  flex flex-col justify-center  p-4 ">
            <div className="text-2xl text-white font-bold"> Patient Directory</div>
            <div>1000 Patient Found</div>
        </div>
        <div className="bg-white text-black  flex justify-between  p-4 ">
            <div className="gap-8 flex border-b-2 border-b-gray-700 w-56">
            <button type="submit" className=" hover:border-b-blue">Table view</button>
            <button type="submit">Card view</button>
            <hr  className="bg-black mb-2"/>
            </div>
            <div>
                <span className="w-2 h-3  bg-black"></span>
                <span>Active Filters</span>
            </div>
        </div>
        </>
    )
}