import { useState } from 'react'
import logo from '../assets/pawLOGO.png'
import BannerPic from '../assets/bannerimg.webp'
import { Dialog, DialogPanel } from '@headlessui/react'
import Form from './Form'
import FormBannerPic from '../assets/paws.jpg'
import { XMarkIcon } from '@heroicons/react/24/solid'


export default function LandingPage() {

const [isOpen, setIsOpen] = useState(false)

  return (
<>
<div className="flex flex-col min-h-screen">
    <header className="bg-white">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <img
              alt="Paw Adoption Logo"
              src={logo}
              className="h-8 w-auto"
            />
          </a>
        </div>
       
            <div className="hidden lg:flex lg:gap-x-12">
            <a href="#" className="text-sm/6 font-extralight text-gray-900">Services</a>
            <a href="#" className="text-sm/6 font-extralight text-gray-900">Community</a>
            <a href="#" className="text-sm/6 font-extralight text-gray-900">About Us</a>
            </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <button className="text-sm/6 font-extralight text-gray-900 hover:bg-gray-100 rounded-md px-2 py-1"
            onClick={()=>setIsOpen(true)}>
            Contact Us <span aria-hidden="true">&rarr;</span>
            </button>
        </div>
      </nav>
    </header>
<div className="flex flex-col md:flex-row flex-1">  
  {/* left side */}
        <div className="w-full md:w-1/2 p-11 flex flex-col justify-center">
        <h1 className="text-4xl font-extralight text-[#3D3D40]">Find Your Forever Friend</h1>
        <p className="mt-4 text-md font-extralight text-gray-600">
            Thousands of animals are waiting for a loving home. Leave your details and we'll get in touch with everything you need to start your adoption journey.
        </p>
        <button className="mt-8 w-fit rounded-md bg-[#6B5244] px-6 py-3 text-sm font-light text-white hover:bg-[#B09898]"
        onClick={() => setIsOpen(true)}>
        Get Started →
        </button>
  </div>

{/* right side */}
        <div className="w-full md:w-1/2 relative h-48 md:h-auto">
        <div 
            className="w-full h-full bg-cover bg-left "
            style={{ backgroundImage: `url(${BannerPic})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-transparent" />
        </div>
    </div>
</div>

{/**modal */}
<Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">

  {/* backdrop */}
  <div className="fixed inset-0 bg-black/30 " />
  
  {/* modal panel */}
  <div className="fixed inset-0 flex items-center justify-center p-4">
    <DialogPanel className="relative rounded-xl w-full max-w-2xl max-h-[95vh] overflow-y-auto bg-[#FFFCF7]">
   
 {/* x button */}
 <button 
  onClick={() => setIsOpen(false)}
  className="sticky top-2 float-right mr-2 mt-2 z-10 bg-white rounded-full p-1 hover:bg-white/70">
  <XMarkIcon className="h-4 w-4 text-black" />
</button>
     <div className="relative w-full h-10 rounded-t-xl ">
     <div className="w-full h-10 bg-cover bg-center rounded-t-xl"
        style={{ backgroundImage: `url(${FormBannerPic})` }}/>
 <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/50" />
    </div>
        <div className="p-4">
        <Form/>
        </div>
    </DialogPanel>
  </div>
</Dialog>
    </>
  )
}


