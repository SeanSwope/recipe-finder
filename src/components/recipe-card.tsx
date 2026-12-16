import cookTimeIcon from '../assets/images/icon-cook-time.svg';
import prepTimeIcon from '../assets/images/icon-prep-time.svg';
import servingsIcon from '../assets/images/icon-servings.svg';
import type { Recipe } from '../types/recipe';
import ImageLoader from '../utils/image-loader';

function RecipeCard({ item, viewRecipe }: { item: Recipe, viewRecipe: (id: number) => void }) {

  const imageSrc = ImageLoader.resolve(item.image.small);

  const onViewRecipeClick = () => {
    viewRecipe(item.id);
  };

  return ( 

    <div id="recipe-item" className="flex flex-col items-start p-2 gap-4 w-full bg-neutral-0 border border-neutral-200 shadow-[0px_8px_16px_-9px_rgba(22,58,52,0.16)] rounded-2.5">
      <div id="recipe-top" className="flex flex-col items-start p-0 gap-4 w-full">
        <div id="recipe-thumbnail" className="flex flex-col justify-center items-center p-0 gap-2.5 w-full rounded-[10px]">
          <img id="recipe-thumbnail-img" src={imageSrc} alt={item.title} className="w-full rounded-[10px]" />
        </div>

        <div id="recipe-info" className="flex flex-col items-start py-0 px-2 gap-4 w-full">
          <div id="description-container" className="flex flex-col items-start p-0 gap-2.5 color-neutral-900">
            <h5 id="recipe-title">{item.title}</h5>
            <p id="recipe-description">{item.overview}</p>
          </div>
          <div id="details-container" className="flex flex-row flex-wrap items-center content-center p-0 gap-y-2 gap-x-4">
            <div id="servings-container" className="flex flex-row justify-center items-center p-0 gap-1.5 rounded-0">
              <img id="user" src={servingsIcon} alt="User Icon" />
              <p id="servings">Servings: {item.servings}</p>
            </div>
            <div id="prep-container" className="flex flex-row justify-center items-center p-0 gap-1.5">
              <img id="timer" src={prepTimeIcon} alt="Timer Icon" />
              <p id="prep-time">Prep: {item.prepMinutes} mins</p>
            </div>
            <div id="cook-container" className="flex flex-row justify-center items-center p-0 gap-1.5">
              <img id="food-3" src={cookTimeIcon} alt="Food Icon" />
              <p id="cook-time">Cook: {item.cookMinutes} mins</p>
            </div>
          </div>
        </div>
      </div>
      <button
        id="view-recipe-button"
        type="button"
        className="w-full rounded-[999px] bg-neutral-900 text-neutral-0 px-8 py-2.5 text-center transition-colors duration-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950"
        onClick={onViewRecipeClick}>
        View Recipe
      </button>
    </div>
   );
}

export default RecipeCard;