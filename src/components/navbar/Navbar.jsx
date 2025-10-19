import { Link } from 'react-router-dom'

export default function Navbar() {
  const pages = [
    { name: 'home', route: '/' },
    { name: 'blogs', route: '/blogs' },
    { name: 'thoughts', route: '/thoughts' },
    { name: 'stories', route: '/story' },
    { name: 'help', route: '/help' }
  ]

  return (
    <div className='flex justify-between px-20 py-4 shadow-lg'>
      <img
        src="https://startupkiduniya.com/wp-content/uploads/2021/04/Digital-%E0%A4%95%E0%A4%BF-Duniya-1-1-e1618203866274-300x108.png"
        alt="logo" className='w-36'
      />
      <ul className='flex justify-start items-center gap-12'>
        {pages.map((page, index) => (
          <li
            key={index}
            className="relative group capitalize text-xl font-semibold cursor-pointer"
          >
            {page.name}
            <span
              className="absolute left-0 bottom-0 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"
            ></span>
          </li>
        ))}
      </ul>
      <button className='bg-yellow-700 px-5 leading-tight text-white font-semibold capitalize text-lg rounded-lg'>
        contact
      </button>
    </div>
  )
}
