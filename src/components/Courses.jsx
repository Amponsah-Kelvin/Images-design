

function Courses() {
    return (
        <>
            <div className="text-center bg-blue-700 text-white p-[100px] mt-5 hidden md:block">
                <div className="text-3xl font-semibold">Show of Desktop</div>
                <div className="font-light">Home/Categories/Courses</div>
            </div>
            <div className="text-center bg-green-700 text-white p-[100px] mt-5 block md:hidden">
                <div className="text-3xl font-semibold">Show on Mobile</div>
                <div className="font-light">Home/Categories/Courses</div>
            </div>
        </>
    )
}

export default Courses;