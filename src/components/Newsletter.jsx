

function Newsletter(){
    return(
        <div className="w-[80%] mx-auto bg-blue-600 text-white pl-10 pt-10 content-center mb-24 pb-5">
            <p className="text-5xl mb-5 font-semibold">
                Subscribe to newsletter
            </p>
            <p className="text-sm w-[550px] leading-3"> 
                Productive followers say he didn't simply sit on a powered
                roof to upper work spread outward, hung over. 
            </p>
            <form className="bg-white inline-block rounded-4xl mt-5 text-black w-[270px] py-1 px-1">
                <input placeholder="Enter your email" type="text"/>
                <button className="bg-blue-500 rounded-full px-0.5 py-0.5 text-white w-[80px]">
                    Subscribe
                </button>
            </form>
        </div>
    )
}

export default Newsletter;