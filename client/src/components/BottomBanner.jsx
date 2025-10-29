import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
  return (
   
    <div className='relative mt-24 bg-green-500 rounded-2xl py-20 px-6 md:px-16 lg:px-24 xl:px-32 overflow-hidden'>
        
        
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-green-400/30 rounded-full blur-[100px] opacity-75"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-green-400/30 rounded-full blur-[100px] opacity-75"></div>

        <div className='relative flex flex-col md:flex-row md:items-center md:gap-12 lg:gap-20'>

            
            <div className='md:w-1/3 mb-12 md:mb-0'>
                <h1 className='text-5xl md:text-6xl font-semibold text-white mb-4 leading-tight'>
                    We Make Grocery Shopping Easy!
                </h1>
                <p className='text-green-100/90 text-lg'>
                    Find out why we are the best choice.
                </p>
            </div>

          
            <div className='md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6'>
                
                {features.map((feature, index)=>(
                    
                
                    <div 
                      key={index} 
                      className='bg-green-600/50 p-6 rounded-lg shadow-xl 
                                 border border-green-400/30
                                 transition-all duration-300 hover:bg-green-600/80 hover:shadow-2xl'
                    >
                        
                        <img 
                          src={feature.icon} 
                          alt={feature.title} 
                          className='w-12 h-12 mb-4'
                        />
                        <div>
                            <h3 className='text-lg font-semibold text-white mb-1'>{feature.title}</h3>
                            <p className='text-green-100/80 text-sm'>{feature.description}</p>
                        </div>
                    </div>

                ))}
            </div>

        </div>
    </div>
  )
}

export default BottomBanner