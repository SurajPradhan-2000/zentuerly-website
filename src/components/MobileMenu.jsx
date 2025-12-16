import React from 'react'
import { NavLink } from 'react-router-dom'


export default function MobileMenu(){
const [open, setOpen] = React.useState(false)
return (
<div className='lg:hidden'>
<button onClick={() => setOpen(!open)} aria-label='Toggle menu' className='p-2 rounded-md text-gray-300'>
<svg width='24' height='24' viewBox='0 0 24 24' fill='none'><path d='M4 6h16M4 12h16M4 18h16' stroke='currentColor' strokeWidth='2' strokeLinecap='round' /></svg>
</button>


{open && (
<div className='absolute top-16 right-4 w-64 bg-[#02121c] border border-[#07232a] rounded-md p-4 shadow-lg'>
<div className='flex flex-col gap-2'>
<NavLink className='text-gray-300' to='/about' onClick={() => setOpen(false)}>About</NavLink>
<NavLink className='text-gray-300' to='/sub-brands' onClick={() => setOpen(false)}>Sub-Brands</NavLink>
<NavLink className='text-gray-300' to='/partners' onClick={() => setOpen(false)}>Partners</NavLink>
<NavLink className='text-gray-300' to='/leadership' onClick={() => setOpen(false)}>Leadership</NavLink>
<NavLink className='text-gray-300' to='/blog' onClick={() => setOpen(false)}>Blog</NavLink>
<NavLink className='text-gray-300' to='/news' onClick={() => setOpen(false)}>News</NavLink>
<NavLink className='text-gray-300' to='/announcements' onClick={() => setOpen(false)}>Announcements</NavLink>
<NavLink className='text-gray-300' to='/events' onClick={() => setOpen(false)}>Events</NavLink>
<NavLink className='text-gray-300' to='/future-vision' onClick={() => setOpen(false)}>Future Vision</NavLink>
<NavLink className='text-gray-300' to='/reviews' onClick={() => setOpen(false)}>Reviews</NavLink>
<NavLink className='text-gray-300' to='/clients' onClick={() => setOpen(false)}>Clients</NavLink>
<NavLink className='text-gray-300' to='/careers' onClick={() => setOpen(false)}>Careers</NavLink>
</div>
</div>
)}
</div>
)
}