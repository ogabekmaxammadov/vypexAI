import React from 'react'

interface TimelineCardProps {
	id: string
	quarter: string
	title: string
	description: string
	isActive?: boolean
}

const TimelineCard: React.FC<TimelineCardProps> = ({
	id,
	quarter,
	title,
	description,
	isActive = false,
}) => {
	// Faol bo'lsa ko'k rangli chegara/soya, aks holda oddiy fon
	const cardClasses = `
    w-64 p-6 rounded-xl relative 
    bg-card-bg text-white 
    transition-all duration-300 ease-in-out
    ${
			isActive
				? 'border border-primary-blue shadow-neon-blue'
				: 'border border-gray-700'
		}
  `

	return (
		<div className='flex flex-col items-center'>
			<div className={cardClasses}>
				<p
					className={`text-sm font-medium mb-2 ${
						isActive ? 'text-primary-blue' : 'text-gray-500'
					}`}
				>
					{quarter}
				</p>
				<h3 className='text-2xl font-bold mb-3'>{title}</h3>
				<p
					className={`text-sm ${isActive ? 'text-gray-200' : 'text-gray-500'}`}
				>
					{description}
				</p>
			</div>

			{/* Vaqt Jadvali Nuqtasi (Pastdagi aylana) */}
			<div
				className={`w-4 h-4 rounded-full mt-4 z-10 ${
					isActive ? 'bg-primary-blue shadow-neon-blue' : 'bg-gray-700'
				}`}
			></div>
		</div>
	)
}

export default TimelineCard
