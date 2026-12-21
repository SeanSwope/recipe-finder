import { Link } from "react-router";
import imageKnifeSquiggle from '../assets/images/pattern-knife.svg';
import imageForkSquiggle from '../assets/images/pattern-fork.svg';

function ReadyToCook() {
  return (
    <section id="call-to-action-section" className="overflow-hidden relative flex flex-col items-center gap-8 w-full py-12 px-4 bg-neutral-200 rounded-2xl">
      <img
        src={imageKnifeSquiggle}
        alt=""
        aria-hidden="true"
        className="absolute -right-12 -top-12.5 lg:-top-8
              h-auto w-[171.78px] max-w-none
              opacity-100 hidden md:block
               z-0"/>
        <img
          src={imageForkSquiggle}
          alt=""
          aria-hidden="true"
          className="absolute -left-12 -bottom-12 lg:-bottom-8
                h-auto w-[179.13px] max-w-none
                opacity-100 hidden md:block
                z-0"/>
      <div id="call-to-action-text" className="flex flex-col items-start p-0 gap-3 z-100" >
        <h2 id="call-to-action-title" className="text-center">Ready to cook smarter?</h2>
        <p id="call-to-action-subtitle" className="text-center">
          Hit the button, pick a recipe, and get dinner on the table—fast.
        </p>
      </div>
      <Link
        to="/recipes"
        className="mt-4 w-44 rounded-lg bg-neutral-900 text-white px-8 py-4 gap-2.5 text-center transition-colors duration-200 hover:bg-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-950"
      >
        Browse Recipes
      </Link>
    </section>
  );
}

export default ReadyToCook;
