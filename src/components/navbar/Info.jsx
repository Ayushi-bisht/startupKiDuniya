import { Mail, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaLinkedin, FaTelegram } from "react-icons/fa";
export default function Info() {
    return (
        <>
            <div className="bg-black flex justify-between px-20 py-2">
                <span className="flex justify-start items-center gap-2">
                    <Mail className="text-yellow-600"/>
                    <p className="text-white">info@startupkiduniya.com</p>
                </span>
                <span className="flex justify-start items-center gap-2">
                    <Phone className="text-yellow-600" />
                    <p className="text-white">+91-9205210093</p>
                </span>
                <div className="flex gap-6 text-2xl">
                    <a href="#"><FaFacebook className="text-blue-500" /></a>
                    <a href="#"><FaInstagram className="text-pink-500" /></a>
                    <a href="#"><FaTwitter className="text-sky-500" /></a>
                    <a href="#"><FaWhatsapp className="text-green-500" /></a>
                    <a href="#"><FaLinkedin className="text-blue-400" /></a>
                    <a href="#"><FaTelegram className="text-red-400" /></a>
                </div>
            </div>
        </>
    )
}