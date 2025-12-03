import React from 'react'
import TimelineCard from './TimeLine'

// Ma'lumotlar
const timelineData = [
	{ id: '1', quarter: '02 - Q1', title: 'Launch', isActive: true },
	{ id: '2', quarter: '02 - Q1', title: 'Launch', isActive: false },
	{ id: '3', quarter: '02 - Q1', title: 'Launch', isActive: false },
	{ id: '4', quarter: '02 - Q1', title: 'Launch', isActive: false },
]

const TimelineSection: React.FC = () => {
	return (
		<div className='bg-dark-bg min-h-screen py-20 px-8 font-sans'>
			{/* Sarlavha Qismi */}
			<header className='max-w-3xl mx-auto text-center mb-16'>
				<h2 className='text-white text-center text-[52px] font-semibold space-2'>
					Upgrade your tradings with{' '}
					<span className='bg-clip-text text-transparent bg-gradient-to-t from-[#7DB5FF]  to-[#F5F9FF]'>
						Predictive AI
					</span>
				</h2>
				<p className='text-gray-500 text-lg'>
					Lorem ipsum nulla vestibulum imperdiet viverra habitant ultrices ac
					nisl sed varius
				</p>
			</header>

			{/* Vaqt Jadvali (Gorizontal Joylashuv) */}
			<div className='relative flex justify-center items-start space-x-8 max-w-7xl mx-auto'>
				{/* Orqa Fon Chizig'i */}
				<div className='absolute top-[calc(100%+24px)] left-0 right-0 h-1 bg-gray-700 mx-auto w-[calc(100%-10rem)]'>
					{/* Faol Chiziq */}
					<div
						className='h-full bg-primary-blue transition-all duration-500'
						style={{ width: '25%' }}
					></div>
				</div>

				{timelineData.map((item, index) => (
					<div key={item.id} className='relative z-20 '>
						<TimelineCard
							id={item.id}
							quarter={item.quarter}
							title={item.title}
							description='Lorem ipsum commodo ac in sed tristique et felis Interdum nil odio congue consequat dolor sagittis diam senectus imperdiet justo morb nibh vel'
							isActive={item.isActive}
						></TimelineCard>

						{index < timelineData.length - 1 && (
							<div
								className={`absolute bottom-[-17px] left-[calc(100%+14px)] transform -translate-x-1/2 w-8 h-1 z-10 
                      ${index < 1 ? 'bg-primary-blue' : 'bg-gray-700'}`}
							></div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

export default TimelineSection
