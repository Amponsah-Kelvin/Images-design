

function Footer(){
    return(
        <div className="bg-blue-600 h-[280px] grid grid-cols-4 text-white rounded-tl-[30px] pt-10 font-semibold px-36 ">
            <p className="">
                <img className="inline-block w-[25px] rounded-full mr-5 "
                 src="https://i.pinimg.com/1200x/34/f6/e0/34f6e0c1d38ef78b17d0a8c2ff8da169.jpg" />
                Edufram 
                    <span className="block text-sm font-light ml-11 leading-0">
                     Online courses
                    </span>
                <div className="font-thin text-sm mt-8">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                     Esse dolor debitis alias vel quia maiores sapiente porro cupiditate.
                     Dignissimos exercitationem non quia eaque praesentium, 
                    sit minus rerum corporis vel eius!
                </div>
            </p>
            <p className="">
                Navigation
                <span className="grid mt-10 leading-10 text-sm font-thin ">
                 Home
                 <span>
                    Pages
                </span>  
                 <span>
                    About us
                 </span>
                </span>
               
            </p>
            <p>
                Quick Picks
                <span className="grid mt-10 leading-10 text-sm font-thin ">
                 Contact Us
                 <span>
                    Terms of Service
                </span>  
                 <span>
                    Privacy Policy
                 </span>
                </span>
            </p>
            <p>
                Popular Courses
                 <span className="grid mt-10 leading-10 text-sm font-thin ">
                    Web Design
                  <span>
                    Web Development
                  </span>  
                 <span>
                    Media Development
                 </span>
                </span>
            </p>
        </div>
        
    )
}

export default Footer;