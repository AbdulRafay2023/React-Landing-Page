import shoeImage from '../assets/imgs/shoe_image.png'
import brandIcon1 from '../assets/imgs/amazon.png'

const Hero = () => {
return (
    <>
    <main className='flex max-w-1280px mx-auto '>
            <div className='flex flex-col items-center height-200vh'>
                <h1 className='text-8xl font-extrabold leading-tight line'>YOUR FEET 
                    DESERVE THE BEST</h1>
                <p className='leading-relaxed'>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR 
                    SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR 
                    SHOES.</p>

                    <div className='hero-btn'>
                            <button className='bg-red-600 text-white'>Shop Now</button>
                            <button className='bg-gray-400 text-white'>Category</button>
                    </div>

                    <div>
                            <p>Also availavble on </p>
                            <div className='brands-icons'>
                                    <img src={brandIcon1} alt="" />
                            </div>
                    </div>
            </div>
            
            
            <div className='hero-image'>
             <img src={shoeImage} alt="" />
            </div>
    </main>
    </>
)
}

export default Hero
