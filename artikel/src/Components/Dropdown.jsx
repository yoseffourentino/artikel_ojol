import React, { useState, useRef, useEffect } from 'react'

const Dropdown = ({ children, title }) => {

  const [openSection, setOpenSection] = useState(null);
  const containerRef = useRef(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  }

  useEffect(() => {
    if (openSection === 1 && containerRef.current) {
        // Scroll the container into view just a bit offset so the header is visible
        setTimeout(() => {
            containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100); 
    }
  }, [openSection]);

  return (
    <div ref={containerRef} className='border border-gray-200 rounded-xl overflow-hidden shadow-sm'>
            <button
                onClick={() => toggleSection(1)}
                className='w-full p-6 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center group'
            >
                <span className='roboto-condensed text-[20px] font-bold text-gray-800 group-hover:text-green-600 transition-colors
                md:text-[24px]
                lg:text-[32px]'>
                {title}</span>
                <span className={`transform transition-transform duration-300 ${openSection === 1 ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </span>
            </button>
            <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openSection === 1 ? 'max-h-[7000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className='bg-gray-50'>
                    { children }
                </div>
            </div>
    </div>
  )
}

export default Dropdown