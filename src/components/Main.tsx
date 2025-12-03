import circle from '../assets/cae2e7dfc29f81a5e3227c31d4f15573dfd42324.png'
import user from '../assets/user.png'
import { Button } from './ui/button'
import { Card } from './ui/card'

const Main = () => {
	return (
		<div className='main-content max-w-[1400px] container-[1400px] mx-auto relative bg-gray-950  text-white overflow-hidden'>
			<div className='relative inset-0 z-0 pointer-events-none'>
				<div className='absolute '></div>
				<img
					src={circle}
					alt='Glow'
					className='absolute top-10 left-0 -w-[226px] h-[216px] opacity-[88%] blur-[5px]'
				/>
			</div>
			<div className='relative inset-0 z-0 pointer-events-none'>
				<div className='absolute '></div>
				<img
					src={circle}
					alt='Glow'
					className='absolute top-[100px] right-[0] -w-[352px] h-[336px] opacity-[88%] '
				/>
			</div>

			<div className='absolute inset-0 z-0'>
				<div
					className='absolute 
                    top-1/2 
                    left-1/2 
                    -translate-x-1/2 
                    -translate-y-1/2
                    w-[600px] h-[300px] 
                    rounded-full 
                    bg-[radial-gradient(circle_at_center,rgba(0,150,255,0.9)_0%,rgba(0,150,255,0.9)_50%,transparent_70%)]
                    filter blur-[100px]
                    '
				></div>
			</div>

			<div className='relative z-10 p-10 text-center'>
				<h1 className=' font-semibold text-6xl'>
					Upgrade your tradings <br /> with{' '}
					<span className='bg-gradient-to-t from-[#7DB5FF]  to-[#F5F9FF] bg-clip-text text-transparent'>
						Predictive AI
					</span>
				</h1>
				<p className='text-[16px] text-gray-400	 mt-4'>
					Lorem ipsum nulla vestibulum imperdiet <br /> viverra habitant
					ultrices ac nisl sed varius
				</p>
				<button className='mt-8 px-6 py-3 bg-secondary text-black cursor-pointer rounded-lg randed-2xl'>
					Join Waitlist
				</button>
			</div>

			<Card className='flex  container-[1400px]  mx-auto max-w-[1400px] mt-[100px] bg-black border border-white/10'>
				<div className='flex items-center gap-[20px] p-[30px]'>
					<div className='flex flex-col gap-[20px] flex-1'>
						<h2 className='font-[500px] text-xl spacing-[2%] bg-gradient-to-t from-[#7DB5FF]  to-[#F5F9FF] bg-clip-text text-transparent '>
							Our Futures
						</h2>
						<h1 className='font-semibold text-[44px] text-white'>
							All Agents Builts to Think <br /> Like Degen Traders
						</h1>
						<div className='flex items-center gap-2 '>
							<Button className='p-[25px] bg-secondary font-bold text-[20px] text-[#090A0E] cursor-pointer hover:bg-secondary/90 z-100'>
								Join Waitlist
							</Button>
						</div>
					</div>

					<div className='relative w-[540px] z-1'>
						{/* BACK BLUR SHADOW */}
						<div
							className='
      absolute
      w-full h-full
      rounded-[40px]
      bg-black/30
      blur-[60px]
      scale-[1.15]
      -translate-y-6
      -translate-x-[6px]
      z-0
    '
						></div>

						{/* MAIN CARD */}
						<Card
							className='
      relative z-[-1]
      bg-[#0f0f0f]/80
      border border-white/10
      shadow-2xl
      backdrop-blur-xl
      p-[30px]
      rounded-[40px]
      rotate-[3deg]
      flex gap-[20px]
    '
						>
							<div className='flex items-center gap-[20px] flex-1'>
								<div className='p-[10px]'>
									<img src={user} className='w-[50px] h-[50px] rounded-xl' />
								</div>

								<div className='flex flex-col gap-[10px] text-white'>
									<h1 className='text-white/70 text-sm'>AI Prediction:</h1>
									<h2 className='leading-[20px] text-[14px]'>
										<span className='font-bold'>$SOL</span> is
										<span className='text-green-400 font-semibold'>
											{' '}
											Bullish{' '}
										</span>
										today.
										<span className='text-green-400'> +15%</span> in last week{' '}
										<br />
										The market will go into correction within
										<span className='text-yellow-300'> 7 days</span>. <br />
										Our prediction:
										<span className='text-red-400 font-bold'> Short </span>
										to the 142.55$
									</h2>
								</div>
							</div>
						</Card>
					</div>
				</div>
			</Card>
		</div>
	)
}

export default Main
