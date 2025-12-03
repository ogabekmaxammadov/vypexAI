import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Link, NavLink } from 'react-router-dom'

const NavigationMenuu = () => {
	return (
		<NavigationMenu className='text-secondary overflow-visible'>
			<NavigationMenuList className='space-x-4'>
				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<NavLink to=''>Token</NavLink>
					</NavigationMenuLink>
				</NavigationMenuItem>

				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<Link to=''>Presale</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>

				<NavigationMenuItem>
					<NavigationMenuLink asChild>
						<Link to=''>Blogs</Link>
					</NavigationMenuLink>
				</NavigationMenuItem>

				<NavigationMenuItem className=''>
					<NavigationMenuTrigger className='bg-transparent active:bg-transparent hover:bg-transparent shadow-none border-none'>
						Resources
					</NavigationMenuTrigger>
					<NavigationMenuContent>
						<ul className='grid gap-2 p-4 w-48'>
							<li>
								<Link to=''>Docs</Link>
							</li>
							<li>
								<Link to=''>FAQ</Link>
							</li>
							<li>
								<Link to=''>Support</Link>
							</li>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>

				<NavigationMenuItem className='realtive '>
					<NavigationMenuTrigger className='bg-transparent active:bg-transparent hover:bg-transparent shadow-none border-none'>
						Socials
					</NavigationMenuTrigger>
					<NavigationMenuContent className=''>
						<ul className='grid gap-2 p-4 w-48'>
							<li>
								<Link to='https://twitter.com'>Twitter</Link>
							</li>
							<li>
								<Link to='https://telegram.org'>Telegram</Link>
							</li>
							<li>
								<Link to='https://discord.com'>Discord</Link>
							</li>
						</ul>
					</NavigationMenuContent>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	)
}

export default NavigationMenuu
