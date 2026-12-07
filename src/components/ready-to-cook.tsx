import { useNavigate } from "react-router";

function ReadyToCook() {
  const navigate = useNavigate();

  const browseRecipes = () => {
    navigate("/recipes");
  }

  return (
    <div className="flex flex-col gap-2.5 pr-4 pl-4 pt-12 pb-12 bg-neutral-200 rounded-4xl">
      <div className="flex flex-col gap-2.5" >
        <h1 className="text-center">Ready to cook smarter?</h1>
        <p className="text-center">
          Hit the button, pick a recipe, and get dinner on the table—fast.
        </p>
      </div>
      <button
        type="button"
        className="mt-4 w-full rounded-lg bg-neutral-900 text-white px-10 py-2 text-center"
        onClick={browseRecipes}>
        Browse Recipes
      </button>
    </div>
  );
}

export default ReadyToCook;
