import { useNavigate } from "react-router";

function ReadyToCook() {
  const navigate = useNavigate();

  const browseRecipes = () => {
    navigate("/recipes");
  }

  return (
    <div id="call-to-action-section" className="flex flex-col items-center gap-8 py-12 px-4 bg-neutral-200 rounded-2xl">
      <div id="call-to-action-text" className="flex flex-col items-start p-0 gap-3" >
        <h2 id="call-to-action-title" className="text-center">Ready to cook smarter?</h2>
        <p id="call-to-action-subtitle" className="text-center">
          Hit the button, pick a recipe, and get dinner on the table—fast.
        </p>
      </div>
      <button
        type="button"
        className="mt-4 rounded-lg bg-neutral-900 text-white px-8 py-4 gap-2.5 text-center transition-colors duration-200 hover:bg-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950"
        onClick={browseRecipes}>
        Browse Recipes
      </button>
    </div>
  );
}

export default ReadyToCook;
