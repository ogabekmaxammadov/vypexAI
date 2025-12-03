import { FiUser } from 'react-icons/fi'
import logo from '../assets/Vector.svg'
import { LanguageSelector } from './LanguageSelector'
import NavigationMenuu from './NavigationMenuu'
import { Button } from './ui/button'
const Navbar = () => {
	return (
		<div className='w-full h-[12vh]  fixed inset-0 z-50 bg-gray-950 '>
			<div className='max-w-[1400px] max-w-5xl mx-auto h-full flex items-center justify-between '>
				<div className='flex gap-3 text-secondary items-center'>
					<img src={logo} alt='' />
					<h2 className='font-semibold text-2xl'>Vypex AI</h2>
				</div>
				<div className='flex items-center gap-5'>
					<NavigationMenuu />
				</div>

				<div className='flex gap-3 items-center'>
					<LanguageSelector />
					<div
						className='user bg-black rounded-lg p-2'
						style={{ boxShadow: 'inset 0 0px 12px rgba(255,255,255,0.5)' }}
					>
						<FiUser className='text-white size-6' />
					</div>
					<Button className='size 5 bg-secondary text-black hover:bg-secondary/90 cursor-pointer py-5 rounded-xl'>
						Join Waitlist
					</Button>
				</div>
			</div>
		</div>
	)
}

export default Navbar
