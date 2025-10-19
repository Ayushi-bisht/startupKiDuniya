import headerImg from '../assets/startup-header.jpg'
import Paytm from '../assets/paytm-office.jpg'
import Thoughts from './Thoughts'
import { Mail, Phone } from 'lucide-react'
function Home() {
    const stories = [
        {
            name: 'Ritesh Agarwal',
            desc: 'Ritesh Agarwal Founder and CEO of Oyo room.',
            date: 'Found in 2013',
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV9Db7ysvqD8vMVrQT8ne4QlRoslppFdXcrw&s'
        },
        {
            name: 'Mukesh Ambani',
            desc: 'Mukesh Ambani CEO of Reliance Industries.',
            date: 'Found in 2013',
            img: 'https://imageio.forbes.com/specials-images/imageserve/5c7d7829a7ea434b351ba0b6/0x0.jpg?format=jpg&crop=1837,1839,x206,y250,safe&height=416&width=416&fit=bounds'

        },
        {
            name: 'Jeff Bezos',
            desc: 'Jeff Bezos Founder and CEO of Amazon.',
            date: 'Found in 2013',
            img: 'https://cdn.britannica.com/56/199056-050-CCC44482/Jeff-Bezos-2017.jpg'

        },
    ]

    const steps = [
        {
            number: '01',
            name: 'write',
            desc: 'Craft your startup story, insights, or updates in a clear and engaging blog format.'
        },
        {
            number: '02',
            name: 'Submit',
            desc: 'Send your blog through our simple submission form for review and approval.'
        },
        {
            number: '03',
            name: 'get published',
            desc: 'Once approved, your blog goes live on StartupKiDuniya and is visible to our community.'
        },
        {
            number: '04',
            name: 'Reach Audience',
            desc: 'Your story reaches readers, investors, and fellow founders, helping you grow your startup’s visibility.'
        },
    ]

    const icons = [
        {
            icon: <Mail className='text-yellow-700' />,
            info: '+91-9205210093'
        },
        {
            icon: <Phone className='text-yellow-700' />,
            info: 'info@startupkiduniya.com'
        },
    ]
    return (
        <>
            <div>
                {/* header */}
                <header className="w-full h-[450px] flex justify-center items-center relative "
                    style={{
                        backgroundImage: `url(${headerImg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }} >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-transparent"></div>
                    <div className='relative z-10 flex flex-col gap-8  justify-start text-start items-start h-full w-full '>
                        <div className='text-white flex flex-col justify-start items-start gap-6 ml-20 mt-20'>
                            <h1 className='text-5xl font-bold '>
                                Share Your Startup <span className='text-yellow-600'>Story</span>
                            </h1>
                            <p className='text-2xl w-[60%] '>
                                StartupKiDuniya is the place for startups to publish detailed blogs, share their journey, insights, and lessons learned, and reach a community that truly values innovation and ideas.                            </p>
                        </div>
                        <button className='text-white ml-20 text-xl font-semibold capitalize bg-yellow-700 p-2 rounded-lg'>
                            explore blogs
                        </button>
                    </div>
                </header>

                {/* //startup stories */}
                <div className='px-20 flex flex-col gap-8 mt-20 '>
                    <span className='flex justify-start items-center gap-5'>
                        <h2 className='text-4xl font-bold capitalize leading-tight'>startUp stories</h2>
                        <hr className='w-[70%]' />
                    </span>
                    <div className='flex justify-start items-start gap-5'>
                        <div className="group w-[500px] h-[400px] cursor-pointer overflow-hidden relative">
                            <div
                                className="w-full h-full bg-center bg-cover bg-no-repeat transition-transform duration-500 ease-in-out group-hover:scale-105"
                                style={{
                                    backgroundImage: `url(${Paytm})`,
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/60 to-transparent"></div>
                                <div className='relative z-10 '>
                                    <span className='flex flex-col justify-end items-start gap-3 h-96 px-10 '>
                                        <h3 className='text-white text-xl font-semibold'>
                                            Vijay Shekhar Sharma Founder and CEO of Paytm.
                                        </h3>
                                        <p className='text-white'>
                                            - Found in 2009
                                        </p>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-6 '>
                            {
                                stories.map((value, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-start items-start gap-3 group cursor-pointer "
                                    >
                                        <img src={value.img} alt="" className="w-24 h-24" />
                                        <span className="flex flex-col gap-1">
                                            {/* Name */}
                                            <h3 className="text-xl font-semibold relative inline-block w-fit ">
                                                {value.name}
                                                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                                            </h3>

                                            {/* Description */}
                                            <p className="text-lg text-gray-600 relative inline-block w-fit ">
                                                {value.desc}
                                                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-gray-500 transition-all duration-300 group-hover:w-full"></span>
                                            </p>

                                            {/* Date */}
                                            <p className="text-base text-gray-500 font-semibold relative inline-block w-fit ">
                                                - {value.date}
                                                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-gray-400 transition-all duration-300 group-hover:w-full"></span>
                                            </p>
                                        </span>
                                    </div>

                                ))
                            }
                            <p className='capitalize text-lg font-bold text-yellow-700 hover:underline cursor-pointer '>read more</p>
                        </div>

                    </div>
                </div>

                {/* steps */}
                <div className='px-20 flex flex-col justify-center items-center text-center gap-8 mt-20 bg-yellow-50 py-10'>
                    <span className='flex flex-col gap-3 '>
                        <h1 className='text-4xl capitalize font-bold '>
                            promote your startUp
                        </h1>
                        <p className='text-lg text-gray-500'>
                            Got a story, product launch, or big idea to share? StartupKiDuniya helps startups like yours reach readers, investors, and potential customers through impactful blog features.
                        </p>
                    </span>
                    <div className='flex justify-start  items-center gap-10'>
                        {
                            steps.map((value, index) => (
                                <div className='flex flex-col justify-normal items-center text-center  gap-2 w-64 h-56 px-4 pt-6 rounded-lg border border-yellow-800 bg-white '>
                                    <h2 className='text-4xl font-bold text-yellow-700'>{value.number}</h2>
                                    <h3 className='text-xl font-semibold capitalize'>{value.name}</h3>
                                    <p className='text-base text-gray-500 '>
                                        {value.desc}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                </div>

                {/* thoughts */}
                    <Thoughts />

                {/* contact us */}
                <div className='flex justify-between gap-10 px-20 my-20 m-auto'>
                    <div className='flex flex-col justify-start items-start gap-6 bg-blue-950 w-[600px] p-10 rounded-lg '>
                        <span className='flex flex-col gap-4'>
                            <p className='bg-yellow-500 text-sm font-bold px-2 py-1 w-fit rounded-full capitalize'>contact us</p>
                            <h3 className='text-2xl font-bold capitalize text-white'>need more information? get in touch</h3>
                            <p className='text-base capitalize text-gray-200 '>
                                Reach out to us for blog submissions, collaborations, or any queries about StartupKiDuniya. Our team will get back to you within 24 – 48 hours.
                            </p>
                        </span>
                        <div className='flex flex-col gap-4'>
                            {
                                icons.map((value, index) => (
                                    <span key={index} className='flex justify-start items-center gap-2'>
                                        {value.icon}
                                        <p className='text-white font-semibold'>{value.info}</p>
                                    </span>
                                ))
                            }
                        </div>
                    </div>
                    <div className='flex flex-col justify-start items-start gap-5'>
                        <span className='flex flex-col gap-1 '>
                            <p className='capitalize text-sm w-fit bg-gray-100 px-2 py-1 rounded-full '>get in touch</p>
                            <h3 className='text-3xl font-bold capitalize '>send message</h3>
                        </span>
                        <p className='capitalize text-lg text-gray-500 '>please fill out the form below with your details and message and our team will get back to you as soon as possible. </p>
                        <span className='capitalize grid grid-cols-2 gap-4 w-full '>
                            <input type="text" placeholder='first name*' className=' border border-black p-2 capitalize rounded-md ' />
                            <input type="text" placeholder='last name*' className='border border-black p-2 capitalize rounded-md ' />
                            <input type="email" placeholder='email address*' className='border border-black p-2 capitalize rounded-md ' />
                            <input type="text" placeholder='phone*' className='border border-black p-2 capitalize rounded-md ' />
                        </span>
                        <textarea name="message" placeholder='write message' id="" className='w-full h-full border border-black p-2 capitalize rounded-md '></textarea>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Home;

