import image from '../assets/unnamed.png'
import DropDown from './DropDown';

function Header() {
    return (
        <div className="flex flex-col md:flex-row  md:justify-between mx-auto w-[80%] mt-5 border-1 p-2 overflow-hidden">
            <div className='flex gap-5 items-center border-1 border-blue-400'>
                <img className='w-[50px] rounded-full inline-block' src={image} alt="picture"></img>
                <span>Home</span>
                <span>About</span>
                <span>Courses</span>
                <span>Pages</span>
            </div>
            <div className=' gap-5 content-center  border-1 border-red-400 mt-5 md:mt-0 hidden md:flex'>
                <div>
                    <img className='w-[50px] block'
                        src="https://static.vecteezy.com/system/resources/thumbnails/009/652/218/small_2x/magnifying-glass-icon-isolated-on-white-background-search-illustration-vector.jpg" />
                </div>
                <div>
                    <img className='w-[50px] block'
                        src="https://cdn-icons-png.flaticon.com/512/5166/5166615.png" />
                </div>
                <div className='bg-blue-600 text-white font-semibold inline py-2 px-4 rounded-4xl'>
                    Sign in
                </div>
            </div>
            <div className='block md:hidden'>
                <DropDown />
            </div>
        </div>
    )
}

export default Header;