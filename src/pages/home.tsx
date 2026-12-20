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
    <div id="whole-page" className="relative container w-full">
        <img
          src={imageSquiggle}
          alt=""
          aria-hidden="true"
          className="absolute -left-50 top-30
                h-[518.56px] w-[634.12px] max-w-none
                origin-top-left rotate-[-4.18deg] opacity-40
                overflow-hidden z-0 md:w-[161vw] md:h-auto md:-left-100"/>

      <section id="hero-section" className="flex flex-col items-start pt-10 pb-0 px-4 w-full gap-10">
        <div id="hero-content" className="z-10 flex flex-col items-start p-0 w-fit gap-2">
          <div id="hero-text" className="relative flex flex-col items-start p-0 gap-2">
            <div id="hero-background" className="absolute left-0 top-7.25 w-45.75 h-5.75 bg-orange-500/40"></div>
            <div>
              <h1>Healthy meals, zero fuss</h1>
            </div>
            <div>
              <p>Discover eight quick, whole-food recipes that you can cook tonight—no processed junk, no guesswork.</p>
            </div>
          </div>
          <Link
            to="/recipes"
            id="hero-button"
            className="flex items-center py-4 px-8 rounded-[10px] bg-neutral-900 text-white text-center transition-colors duration-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950"
          >
            Start exploring
          </Link>
        </div>
        <div className="relative z-10flex flex-col justify-center items-center p-0 w-full aspect-3/2">
          <picture>
            <source className="opacity-100 w-full" media="(min-width: 768px)" srcSet={imageHomeHeroLarge} />
            <img
              className="block aspect-3/2 w-full object-cover opacity-100"
              src={imageHomeHeroSmall}
              alt="A woman preparing vegetables in her kitchen."
            />
          </picture>
        </div>
      </section>

      <section id="feature-section" className='flex flex-col items-start pt-16 px-4 pb-0 g-8'>
        <div id="feature-title" className='min-h-12'>
          <h2>What you'll get</h2>
        </div>
        <div id="feature-list" className='flex flex-col items-start gap-4.5 p-0'>
          <div id="feature-item-1" className='flex flex-col items-start gap1.5 p-0'>
            <img className="flex justify-center iems-center py-1 px-2 w-15 h-15 max-w-15 max-h-1 box-border bg-neutral-0" src={imageWholeFoodRecipes} alt="" aria-hidden="true" />
            <div id="feature-item-1-text" className='flex flex-col items-start gap-0.75 p-0'>
              <h3>Whole-food recipes</h3>
              <p className='h-15 w-full'>Each dish uses everyday, unprocessed ingredients.</p>
            </div>
          </div>
          <div id="feature-item-2" className='flex flex-col items-start gap-1.5 p-0'>
            <img className="flex justify-center iems-center py-1 px-2 w-15 h-15 max-w-15 max-h-15 bg-neutral-0" src={imageMinimumFuss} alt="" aria-hidden="true" />
            <div id="feature-item-2-text" className='flex flex-col items-start gap-0.75 p-0'>
              <h3>Minimum fuss</h3>
              <p className='h-15 w-full'>All recipes are designed to make eating healthy quick and easy.</p>
            </div>
          </div>
          <div id="feature-item-3" className='flex flex-col items-start gap-1.5 p-0'>
            <img className="flex justify-center iems-center py-1 px-2 w-15 h-15 max-w-15 max-h-15 bg-neutral-0" src={imageSearchInSeconds} alt="" aria-hidden="true" />
            <div id="feature-item-3-text">
              <h3>Search in seconds</h3>
              <p>Filter by name or ingredient and jump straight to the recipe you need.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="real-life-section" className="flex flex-col items-start justify-center pt-16 px-4 pb-0 gap-8">
        <div id="real-life-text" className="flex flex-col gap-5 items-start p-0">
          <div id="real-life-title" className="min-h-12">
            <h2>Built for real life</h2>
          </div>
          <div id="real-life-description">
            <p>Cooking shouldn't be complicated. These recipes come in under 
            30 minutes of active time, fit busy schedules, and taste good 
            enough to repeat.</p>
          </div>
          <div id="real-life-subtitle">
            <p>Whether you're new to the kitchen or just need fresh ideas, 
            we've got you covered.</p>
          </div>
        </div>
        <div id="real-life-image" className="flex flex-col justify-center items-center p-0 g-[5.4px] w-full aspect-3/2 rounded-[9.78253px]">
          <picture>
            <source media="(min-width: 768px)" srcSet={imageBuiltForRealLifeLarge} />
            <img
              src={imageBuiltForRealLifeSmall}
              alt="A person chopping fresh vegetables on a cutting board."
              className="block aspect-3/2 w-full object-cover opacity-100"
            />
          </picture>
        </div>
      </section>

      <div id="call-to-action-section" className="container flex flex-col items-start pt-16 px-4 pb-0 gap-2.5">
        <ReadyToCook />
      </div>
    </div>
   );
}

export default HomePage;