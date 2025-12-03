import { Button } from '@/components/ui/button'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'

export function LanguageSelector() {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant='ghost'
					className='text-white px-2 bg-transparent size-10 font-semibold'
				>
					EN
				</Button>
			</PopoverTrigger>

			<PopoverContent
				className='w-30 bg-black text-white p-0  border-none shadow-inner align-center'
				style={{ boxShadow: 'inset 0 0px 12px rgba(255,255,255,0.5)' }}
			>
				<ul className=''>
					<li>
						<button
							className='w-full h-full text-left hover:text-black px-5 py-2 
						rounded-xl hover:bg-white '
						>
							English
						</button>
					</li>
					<li>
						<button
							className='w-full h-full text-left hover:text-black px-5 py-2 
						rounded-xl hover:bg-white'
						>
							Spanish
						</button>
					</li>
					<li>
						<button
							className='w-full h-full text-left hover:text-black px-5 py-2 
						rounded-xl hover:bg-white'
						>
							Deutsch
						</button>
					</li>
					<li>
						<button
							className='w-full h-full text-left hover:text-black px-5 py-2 
						rounded-xl hover:bg-white'
						>
							Arabic
						</button>
					</li>
				</ul>
			</PopoverContent>
		</Popover>
	)
}
