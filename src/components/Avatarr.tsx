import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const Avatarr = () => {
	return (
		<Avatar className='bg-black rounded-md w-10 h-10'>
			<AvatarImage src='/user.png' alt='User' />
			<AvatarFallback className='text-white bg-transparent'>U</AvatarFallback>
		</Avatar>
	)
}

export default Avatarr
