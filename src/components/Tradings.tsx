import frame1 from '../assets/c8cd35b8b7e385d8be08ed8aa4f154403255bcdf.png'
import circle from '../assets/cae2e7dfc29f81a5e3227c31d4f15573dfd42324.png'
import iframe2 from '../assets/Frame 2131329178 (1).png'
import { Card } from './ui/card'

const Tradings = () => {
	return (
		<div className='container-[1400px] flex flex-col gap-[50px] mx-auto max-w-[1400px] pt-[100px]'>
			<div className='flex flex-col gap-[15px]'>
				<h1 className='text-white text-center text-[52px] font-semibold space-2'>
					Upgrade your tradings <br /> with{' '}
					<span className='bg-gradient-to-t from-[#7DB5FF]  to-[#F5F9FF] bg-clip-text text-transparent'>
						Predictive AI
					</span>
				</h1>
				<p className='text-[20px] space-2 text-[#6C7492] text-center'>
					Lorem ipsum nulla vestibulum imperdiet <br /> viverra habitant
					ultrices ac nisl sed varius
				</p>
			</div>
			<div className='flex gap-[30px]'>
				<Card
					className='bg-[#0D0E14B2]/80
      border border-white/10
      shadow-2xl cursor-pointer drop-shadow-4xl hover:bg-white/90 transition-all duration-300 ease-in-out'
				>
					<div className='flex flex-col items-center px-[50px]'>
						<img
							src={frame1}
							alt=''
							className='bg-transparent w-[272px] h-[340px] bg-position-center bg-no-repeat bg-contain object-cover'
						/>
						<h2 className='font-semibold text-center text-[38px] text-white'>
							AI Powered Predictive Analytics
						</h2>
						<p className='text-[20px] text-center space-[2] text-[#6C7492]'>
							Lorem ipsum nulla vestibulum imperdiet viverra habitant ultrices
							ac nisl sed varius
						</p>
					</div>
				</Card>

				<Card
					className='bg-[#0D0E14B2]/80
      border border-white/10
      shadow-2xl drop-shadow-4xl cursor-pointer hover:bg-white/90 hover:text-black transition-all duration-300 ease-in-out'
				>
					<div className='flex flex-col items-center px-[50px]'>
						<img
							src={circle}
							alt=''
							className='bg-transparent w-[454px] h-[340px]'
						/>
						<h2 className='font-semibold text-center text-[38px] text-white'>
							AI Powered Predictive Analytics
						</h2>
						<p className='text-[20px] text-center space-[2] text-[#6C7492]'>
							Lorem ipsum nulla vestibulum imperdiet viverra habitant ultrices
							ac nisl sed varius
						</p>
					</div>
				</Card>

				<Card
					className='bg-[#0D0E14B2]/80
      border border-white/10
      shadow-2xl cursor-pointer hover:bg-white/90 transition-all duration-300 ease-in-out'
				>
					<div className='flex flex-col items-center px-[50px]'>
						<img
							src={iframe2}
							alt=''
							className='bg-transparent w-[272px] h-[340px]'
						/>
						<h2 className='font-semibold text-center text-[38px] text-white'>
							AI Powered Predictive Analytics
						</h2>
						<p className='text-[20px] text-center space-[2] text-[#6C7492]'>
							Lorem ipsum nulla vestibulum imperdiet viverra habitant ultrices
							ac nisl sed varius
						</p>
					</div>
				</Card>
			</div>
		</div>
	)
}

export default Tradings
