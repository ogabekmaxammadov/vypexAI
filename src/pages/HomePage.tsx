import Main from '@/components/Main'
import Statistics from '@/components/Statistics'
import TimelineSection from '@/components/TimeLineSection'
import Tradings from '@/components/Tradings'

const HomePage = () => {
	return (
		<div className='bg-gray-950 mt-20' style={{ marginTop: '12vh' }}>
			<div className='container-[1400px] relative mx-auto'>
				<Main />
				<Tradings />
				<Statistics />
				<TimelineSection />
			</div>
		</div>
	)
}

export default HomePage
