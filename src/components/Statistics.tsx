import statistics from '../assets/statistics.png'
import statistics1 from '../assets/statistics1.png'
import statistics2 from '../assets/statistics2.png'
import statistics3 from '../assets/statistics3.png'

const Statistics = () => {
	return (
		<div className='container-[1400px] mx-auto max-w-[1400px]'>
			<div className='text-center relative'>
				<img
					src={statistics}
					alt=''
					className='border border-white/20 rounded-[20px] w-[962px] h-[676px] mx-auto mt-[100px]'
				/>
				<img
					src={statistics1}
					alt=''
					className='w-[365px] h-[325px] absolute top-[100px]'
				/>
				<img
					src={statistics2}
					alt=''
					className='absolute top-[350px] right-[0px]'
				/>
				<img
					src={statistics3}
					alt=''
					className='absolute bottom-[70px] left-[230px]'
				/>
			</div>
		</div>
	)
}

export default Statistics
