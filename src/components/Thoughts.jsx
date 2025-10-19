import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Thoughts() {
    const sliderRef = useRef(null);
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 4000,
        arrows: false,
        centerPadding: "60px",
    };

    const thoughts = [
        {
            quote: "Believe in your idea, even when no one else does. Persistence beats everything.",
            name: "Vijay Shekhar Sharma",
            company: "Founder & CEO, Paytm",
        },
        {
            quote: "Build something valuable before you think about valuation.",
            name: "Nithin Kamath",
            company: "Co-founder, Zerodha",
        },
        {
            quote: "The key to success is staying obsessed with solving your customer’s problems.",
            name: "Deepinder Goyal",
            company: "Founder & CEO, Zomato",
        },
        {
            quote: "Dream big, start small, and keep moving fast.",
            name: "Bhavish Aggarwal",
            company: "Co-founder & CEO, Ola",
        },
        {
            quote: "Don’t build for investors, build for your users — they decide your success.",
            name: "Byju Raveendran",
            company: "Founder, BYJU’S",
        },
    ];

    return (
        <div className="w-full px-20 py-12 text-center mt-20 ">
            <div className="flex justify-between items-center ">
                <span className="flex flex-col justify-start items-start gap-1 ">
                    <p className="text-sm bg-gray-100 px-4 py-1 rounded-full  ">
                        Startup Voices
                    </p>
                    <h2 className="text-3xl font-bold capitalize">Thoughts from India’s leading startup founders</h2>
                </span>
                <div className="flex justify-start items-center gap-2 ">
                    <button
                        className="bg-yellow-600 text-white px-3 py-1.5 rounded-full shadow-md hover:bg-yellow-700 "
                        onClick={() => sliderRef?.current?.slickPrev()}
                    >
                        ←
                    </button>
                    <button
                        className="bg-yellow-600 text-white px-3 py-1.5 rounded-full shadow-md hover:bg-yellow-700"
                        onClick={() => sliderRef?.current?.slickNext()}
                    >
                        →
                    </button>
                </div>
            </div>

            <Slider ref={sliderRef} {...settings}>
                {thoughts.map((t, i) => (
                    <div key={i} className="slick-slide py-5   ">
                        <div className="mx-2 bg-white rounded-xl min-h-56 shadow-md p-8 flex flex-col items-center justify-between ">
                            <p className="text-lg md:text-xl text-gray-700 italic mb-6">“{t.quote}”</p>
                            <span className="flex flex-col gap-1 ">
                                <h4 className="text-xl font-semibold text-gray-900">{t.name}</h4>
                                <p className="text-gray-500 text-sm">{t.company}</p>
                            </span>
                        </div>
                    </div>
                ))}
            </Slider>

        </div>
    );
}
