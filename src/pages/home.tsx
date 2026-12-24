import { Link } from 'react-router';
import imageHomeHeroSmall from '../assets/images/image-home-hero-small.webp';
import imageHomeHeroLarge from '../assets/images/image-home-hero-large.webp';
import imageBuiltForRealLifeSmall from '../assets/images/image-home-real-life-small.webp';
import imageBuiltForRealLifeLarge from '../assets/images/image-home-real-life-large.webp';
import imageWholeFoodRecipes from '../assets/images/icon-whole-food-recipes.svg';
import imageMinimumFuss from '../assets/images/icon-minimum-fuss.svg';
import imageSearchInSeconds from '../assets/images/icon-search-in-seconds.svg';
import imageSquiggle from '../assets/images/pattern-squiggle-1.svg';
import ReadyToCook from '../components/ready-to-cook';

function HomePage() {
	return (
		<div id='whole-page' className='relative w-full'>
			<img
				src={imageSquiggle}
				alt=''
				aria-hidden='true'
				className='absolute -left-50 top-30
                h-[518.56px] w-[634.12px] max-w-none
                origin-top-left rotate-[-4.18deg] opacity-40
                z-0 md:w-[161vw] md:h-auto md:-left-100'
			/>

			<section
				id='hero-section'
				className='flex flex-col items-start pt-10 pb-0 px-4 w-full gap-10'>
				<div
					id='hero-content'
					className='z-10 flex flex-col items-start w-fit gap-2'>
					<div
						id='hero-text'
						className='relative flex flex-col items-start gap-2'>
						<div>
              <h1>
                <span className="relative isolate before:absolute before:inset-x-0 before:bottom-1 before:-z-10 before:h-[0.45em] before:bg-orange-500/40">
                  Healthy
                </span>
                {' '}meals, zero fuss
              </h1>            
						</div>
						<div>
							<p>
								Discover eight quick, whole-food recipes that
								you can cook tonight—no processed junk, no
								guesswork.
							</p>
						</div>
					</div>
					<Link
						to='/recipes'
						id='hero-button'
						className='flex items-center py-4 px-8 rounded-[10px] bg-neutral-900 text-white text-center transition-colors duration-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950'>
						Start exploring
					</Link>
				</div>
				<div className='relative z-10 flex flex-col justify-center items-center w-full aspect-3/2'>
					<picture>
						<source
							className='w-full'
							media='(min-width: 768px)'
							srcSet={imageHomeHeroLarge}
						/>
						<img
							className='block aspect-3/2 w-full object-cover'
							src={imageHomeHeroSmall}
							alt='A woman preparing vegetables in her kitchen.'
						/>
					</picture>
				</div>
			</section>

			<section
				id='feature-section'
				className='flex flex-col items-start pt-16 px-4 pb-0 gap-8'>
				<div id='feature-title' className='min-h-12'>
					<h2>What you'll get</h2>
				</div>
				<div
					id='feature-list'
					className='grid grid-cols-1f lg:grid-cols-3 items-start gap-4.5'>
					<div
						id='feature-item-1'
						className='flex flex-col items-start gap-1.5'>
						<img
							className='flex justify-center items-center py-1 px-2 w-15 h-15 max-w-15 max-h-15 box-border bg-neutral-0'
							src={imageWholeFoodRecipes}
							alt=''
							aria-hidden='true'
						/>
						<div
							id='feature-item-1-text'
							className='flex flex-col items-start gap-0.75'>
							<h3>Whole-food recipes</h3>
							<p className='h-15 w-full'>
								Each dish uses everyday, unprocessed
								ingredients.
							</p>
						</div>
					</div>
					<div
						id='feature-item-2'
						className='flex flex-col items-start gap-1.5'>
						<img
							className='flex justify-center items-center py-1 px-2 w-15 h-15 max-w-15 max-h-15 bg-neutral-0'
							src={imageMinimumFuss}
							alt=''
							aria-hidden='true'
						/>
						<div
							id='feature-item-2-text'
							className='flex flex-col items-start gap-0.75'>
							<h3>Minimum fuss</h3>
							<p className='h-15 w-full'>
								All recipes are designed to make eating healthy
								quick and easy.
							</p>
						</div>
					</div>
					<div
						id='feature-item-3'
						className='flex flex-col items-start gap-1.5'>
						<img
							className='flex justify-center items-center py-1 px-2 w-15 h-15 max-w-15 max-h-15 bg-neutral-0'
							src={imageSearchInSeconds}
							alt=''
							aria-hidden='true'
						/>
						<div id='feature-item-3-text'>
							<h3>Search in seconds</h3>
							<p>
								Filter by name or ingredient and jump straight
								to the recipe you need.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section
				id='real-life-section'
				className='flex flex-col items-start justify-center pt-16 px-4 pb-0 gap-8'>
				<div
					id='real-life-text'
					className='flex flex-col gap-5 items-start'>
					<div id='real-life-title' className='min-h-12'>
						<h2>Built for real life</h2>
					</div>
					<div id='real-life-description'>
						<p>
							Cooking shouldn't be complicated. These recipes come
							in under 30 minutes of active time, fit busy
							schedules, and taste good enough to repeat.
						</p>
					</div>
					<div id='real-life-subtitle'>
						<p>
							Whether you're new to the kitchen or just need fresh
							ideas, we've got you covered.
						</p>
					</div>
				</div>
				<div
					id='real-life-image'
					className='flex flex-col justify-center items-center gap-[5.4px] w-full aspect-3/2 rounded-[9.78253px]'>
					<picture>
						<source
							media='(min-width: 768px)'
							srcSet={imageBuiltForRealLifeLarge}
						/>
						<img
							src={imageBuiltForRealLifeSmall}
							alt='A person chopping fresh vegetables on a cutting board.'
							className='block aspect-3/2 w-full object-cover '
						/>
					</picture>
				</div>
			</section>

			<div
				id='call-to-action-section'
				className='flex flex-col items-stretch pt-16 px-4 pb-0 gap-2.5'>
				<ReadyToCook />
			</div>
		</div>
	);
}

export default HomePage;
