import Image from "next/image"
import Link from "next/link"
export default function Navbar(){
    return(
         <div className="py-6 px-19 flex items-center" >
                <div className="flex"><Image alt="logo" className="w-[50px] h-[40px] mt-1" width={100} height={100} src="/images/logo.png" />
                <span className="font-lato text-[34px] font-[700] text-black ">Luminae</span>
               
                </div>
                 <div className="ml-8 border-2 px-2 rounded-sm flex border-gray-200">
                    <input type="text" placeholder="Search Products" className="placeholder:text-gray-400 border-0 placeholder:font-[500] placeholder:text-[14px]" />
                    <select className="text-gray-700 text-[14px] font-lato font-extralight" >
                         <option value="disabled hidden selected" className="tracking-widest">All categories</option>
                     <option>T-shirts</option>
                    <option>Caps</option>
                    <option>shirts</option>
                    <option>Jeans</option></select>
                    
                    <div className="ml-4 border-l-2  mt-2    h-8 "/>
                        <div className="px-3">
                            <Image src="/images/Vector.jpg" className="h-5  w-5 mt-3" width={100} height={100} alt=""/>
                        </div>
                    
                </div>
                <div className="space-x-16 font-lato text-[14px] ml-24">
                    <Link href="/about" className="text-gray-600">About us</Link>
                    <Link href="/about" className="text-gray-600">Blog</Link>
                    <Link href="/about" className="text-gray-600">Contact us</Link>
                    <Link href="/about" className="text-gray-600">Help & support</Link>
                </div>
                <div className="ml-34">
                    <Image src="/images/social.png" height={100} width={100} alt="" />
                </div>
            </div>
    )
}