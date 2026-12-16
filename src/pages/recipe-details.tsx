import { Link, useNavigate, useParams } from "react-router";
import type { Recipe } from "../types/recipe";
import ImageLoader from "../utils/image-loader";
import cookTimeIcon from '../assets/images/icon-cook-time.svg';
import prepTimeIcon from '../assets/images/icon-prep-time.svg';
import servingsIcon from '../assets/images/icon-servings.svg';
import ArrowBullet from "../assets/images/icon-bullet-point.svg";
import RecipeCard from "../components/recipe-card";

// currentRecipe={currentRecipe} setCurrentRecipe={setCurrentRecipe} items={recipes}
export default function RecipeDetails({currentRecipeId, setCurrentRecipeId, items}:{currentRecipeId: number, setCurrentRecipeId: (id: number) => void, items: Recipe[]}) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const routeRecipeId = id ? Number(id) : currentRecipeId;
  const recipeItem = items.find(item => item.id === routeRecipeId);

  /* Show error message if recipe not found */
  if (!recipeItem) {
    return (
      <div id="content-container" className="px-4 py-12">
        <h1>Recipe not found</h1>
      </div>
    );
  }

  const filteredRecipeList = items.filter((recipe) => recipe.id !== recipeItem.id).slice(0, 3);
  const imageSrc = ImageLoader.resolve(recipeItem.image.small);

  const handleRecipeSelect = (id: number) => {
    setCurrentRecipeId(id);
    navigate(`/recipe/${id}`);
  };

  return (
    <article id="content-container" className="flex flex-col items-start px-4 py-12">
      <article id="recipe-details" className="flex flex-col items-start px-0 pt-0 pb-12 gap-4">
        <nav id="breadcrumbs" aria-label="Breadcrumb" className="flex justify-center items-center p-0 gap-1.5">

          <Link id="breadcrumb-link" to="/recipes">
            <span>
              Recipes
            </span>
          </Link>
          <span id="breadcrumb-separator" aria-hidden="true">
            /
          </span>
          <span
            id="recipe-title"
            aria-current="page">
            {recipeItem.title}
          </span>
        </nav>
        <div id="recipe-content" className="flex flex-col items-start p-0 gap-10">
          <img id="recipe-thumbnail-img" src={imageSrc} alt={recipeItem.title} className="w-85.75 h-85.75 rounded-[10px]" />

          <div id="recipe-info" className="flex flex-col items-start p-0 gap-5">
            <h1 id="recipe-name">
              {recipeItem.title}
            </h1>
            <p id="recipe-description">
              {recipeItem.overview}
            </p>
            <div id="details-container" className="flex flex-wrap items-center content-center p-0 gap-x-4 gap-y-2">
              <div id="servings-container" className="flex justify-center items-center p-0 gap-2 rounded-0">
                <img id="user" src={servingsIcon} alt="User Icon" />
                <p id="servings">Servings: {recipeItem.servings}</p>
              </div>
              <div id="prep-container" className="flex justify-center items-center p-0 gap-2 rounded-0">
                <img id="timer" src={prepTimeIcon} alt="Timer Icon" />
                <p id="prep-time">Prep: {recipeItem.prepMinutes} mins</p>
              </div>
              <div id="cook-container" className="flex justify-center items-center p-0 gap-2">
                <img id="food-3" src={cookTimeIcon} alt="Food Icon" />
                <p id="cook-time">Cook: {recipeItem.cookMinutes} mins</p>
              </div>
            </div>
            <section id="ingredients-section" aria-labelledby="ingredients-title" className="flex flex-col items-start w-full p-0 gap-4">
              <h2 id="ingredients-title">
                Ingredients
              </h2>
              <div id="ingredients-list" className="flex flex-col items-start w-full p-0 gap-2">
                {recipeItem.ingredients.map((item, index) => (
                  <div key={index} id={index === 0 ? "ingredient-item" : `ingredient-item-${index + 1}`} className="flex items-start w-full p-0 gap-2">
                    <img id={index === 0 ? "ingredient-text" : `ingredient-text-${index + 1}`} src={ArrowBullet} alt="Bullet Point Icon" className="flex items-center w-6 h-6 shrink-0 p-0 gap-2"/>
                    <p id={index === 0 ? "ingredient-text" : `ingredient-text-${index + 1}`}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>
            <section id="instructions-section" aria-labelledby="instructions-title" className="flex flex-col items-start w-full p-0 gap-4">
              <h2 id="instructions-title">
                Instructions
              </h2>
              <div id="instructions-list" className="flex flex-col items-start w-full p-0 gap-2">
                {recipeItem.instructions.map((item, index) => (
                  <div key={index} id={index === 0 ? "instruction-item" : `instruction-item-${index + 1}`} className="flex items-start w-full shrink-0 p-0 gap-2">
                    <img id={index === 0 ? "instruction-text" : `instruction-text-${index + 1}`} src={ArrowBullet} alt="Bullet Point Icon" className="flex items-center w-6 h-6 shrink-0 p-0 gap-2" />
                    <p id={index === 0 ? "instruction-text" : `instruction-text-${index + 1}`}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>

      <article id="more-recipes-section" className="flex flex-col justify-center items-center py-12 px-0 gap-6">
        <h3 id="more-recipes-title">
          More Recipes
        </h3>
        <div id="more-recipes-list" className="flex flex-row flex-wrap justify-center items-center p-0 gap-8">
          {filteredRecipeList.map((item) => (
            <RecipeCard key={item.id} item={item} viewRecipe={handleRecipeSelect} />
          ))}
        </div>
      </article>
    </article>
  )
}
