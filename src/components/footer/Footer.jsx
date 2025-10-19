import { Mail, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    const socialIcon = [
        {
            icon: <FaFacebook className="text-yellow-500" size={20} />
        },
        {
            icon: <FaInstagram className="text-yellow-500" size={20} />
        }, {
            icon: <FaLinkedin className="text-yellow-500" size={20} />
        }, {
            icon: <FaTwitter className="text-yellow-500" size={20} />
        }, {
            icon: <FaWhatsapp className="text-yellow-500" size={20} />
        },
    ]
    return (
        <>
            <div className="flex flex-col gap-10  px-20 py-10 bg-black ">
                <div className="flex flex-col justify-start items-start gap-10 ">
                    <img src="https://startupkiduniya.com/wp-content/uploads/2021/04/Digital-%E0%A4%95%E0%A4%BF-Duniya-1-1-e1618203866274-300x108.png" alt="" className="w-48  " />
                    <div className="flex justify-between items-start  gap-28  ">
                        <div className="flex flex-col justify-star items-start gap-3 ">
                            <h4 className="text-yellow-600 capitalize font-bold text-xl ">contact us</h4>
                            <span className="flex justify-start items-center gap-2">
                                <Mail className="text-base  text-yellow-600 " />
                                <p className="text-base text-white ">+91-9205210093</p>
                            </span>
                            <span className="flex justify-start items-center gap-2">
                                <Phone className="text-base  text-yellow-600 " />
                                <p className="text-base text-white ">info@startupkiduniya.com</p>
                            </span>
                        </div>
                        <span>
                            <h4 className="text-yellow-600 text-xl font-bold capitalize ">about us</h4>
                            <p className="text-white text-base ">A space for startups to publish blogs, share experiences, and grow their visibility.</p>
                        </span>
                        <span>
                            <h4 className="text-yellow-600 text-xl font-bold capitalize ">information</h4>
                            <ul className="text-white flex flex-col justify-start items-start gap-1 capitalize">
                                <li className="underline"><a href="">startUp stories</a></li>
                                <li className="underline"><a href="">blogs</a></li>
                                <li className="underline"><a href="">thoughts</a></li>
                                <li className="underline"><a href="">contact us</a></li>
                            </ul>
                        </span>
                        <div className="flex flex-col gap-3 ">
                            <span className="flex justify-start items-center gap-2 ">
                                <Mail className="text-yellow-600 " size={21} />
                                <h4 className="text-white text-lg  font-semibold capitalize">subscribe more info</h4>
                            </span>
                            <input type="text" className="bg-white p-2 capitalize rounded-sm " placeholder="enter your email" />
                            <button className="bg-yellow-600 w-fit text-white px-3 py-1  capitalize font-semibold rounded-md  ">subscribe</button>
                        </div>
                    </div>
                </div>
                <hr className="w-full border border-gray-400 " />

                <span className="flex justify-center items-center gap-4  ">
                    {
                        socialIcon.map((value, index) => (
                            <a href="" key={index}>{value.icon}</a>
                        ))
                    }
                </span>
            </div>
        </>
    )
}