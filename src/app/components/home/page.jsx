import Image from "next/image"
import Link from "next/link"
import Navbar from "../navbar/page"
import Topbanner from "../topbanner/page"
import Section from "../section1/page"
import FlashSales from "../flashsales/page"
export default function Home(){
    return(

        <div>
           <Navbar/>
           <Topbanner/>
           <Section/>
           <FlashSales/>
        </div>
    )
}