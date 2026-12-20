import cookTimeIcon from '../assets/images/icon-cook-time.svg';
import prepTimeIcon from '../assets/images/icon-prep-time.svg';
import servingsIcon from '../assets/images/icon-servings.svg';
import { Link } from 'react-router';
import type { Recipe } from '../types/recipe';
import ImageLoader from '../utils/image-loader';

function RecipeCard({ item }: { item: Recipe }) {

  const imageSrcSmall = ImageLoader.resolve(item.image.small);
  const imageSrcLarge = ImageLoader.resolve(item.image.large) ?? imageSrcSmall;

  // console.log(imageSrcSmall, imageSrcLarge);

  return ( 

    <article id="recipe-item" className="flex flex-col items-start p-2 gap-4 w-full bg-neutral-0 border border-neutral-200 shadow-[0px_8px_16px_-9px_rgba(22,58,52,0.16)] rounded-2.5">
      <div id="recipe-top" className="flex flex-col items-start p-0 gap-4 w-full">
        <div id="recipe-thumbnail" className="flex flex-col justify-center items-center p-0 gap-2.5 w-full rounded-[10px]">
          <picture id="recipe-thumbnail-img" className="w-full h-autorounded-[10px]">
            <source className="opacity-100" media="(min-width: 768px)" srcSet={imageSrcLarge} />
            <img
              className="block w-full aspect-3/2 object-cover opacity-100"
              src={imageSrcSmall}
              alt={`Prepared ${item.title}`}
            />          
          </picture>
        </div>

        <div id="recipe-info" className="flex flex-col items-start py-0 px-2 gap-4 w-full">
          <div id="description-container" className="flex flex-col items-start p-0 gap-2.5 color-neutral-900">
            <h5 id="recipe-title">{item.title}</h5>
            <p id="recipe-description">{item.overview}</p>
          </div>
          <div id="details-container" className="flex flex-row flex-wrap items-center content-center p-0 gap-y-2 gap-x-4">
            <div id="servings-container" className="flex flex-row justify-center items-center p-0 gap-1.5 rounded-0">
              <img id="user" src={servingsIcon} alt="" aria-hidden="true" />
              <p id="servings">Servings: {item.servings}</p>
            </div>
            <div id="prep-container" className="flex flex-row justify-center items-center p-0 gap-1.5">
              <img id="timer" src={prepTimeIcon} alt="" aria-hidden="true" />
              <p id="prep-time">Prep: {item.prepMinutes} mins</p>
            </div>
            <div id="cook-container" className="flex flex-row justify-center items-center p-0 gap-1.5">
              <img id="food-3" src={cookTimeIcon} alt="" aria-hidden="true" />
              <p id="cook-time">Cook: {item.cookMinutes} mins</p>
            </div>
          </div>
        </div>
      </div>
      <Link
        to={`/recipe/${item.id}`}
        id="view-recipe-button"
        className="w-full rounded-[999px] bg-neutral-900 text-neutral-0 px-8 py-2.5 text-center transition-colors duration-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950"
      >
        View Recipe
      </Link>
    </article>
   );
}

export default RecipeCard;