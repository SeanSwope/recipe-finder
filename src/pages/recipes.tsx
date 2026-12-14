import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import RecipeCard from '../components/recipe-card';
import chevronDownIcon from '../assets/images/icon-chevron-down.svg';
import type { Recipe } from '../types/recipe';

const prepTimeOptions = ['0 minutes', '5 minutes', '10 minutes'];
const cookTimeOptions = ['0 minutes', '5 minutes', '10 minutes','15 minutes', '20 minutes'];

function RecipesPage({ items, setSelectedRecipeId }: { items: Recipe[], setSelectedRecipeId: (id: number) => void }) {
  const navigate = useNavigate();
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const [isPrepTimeDropdownOpen, setIsPrepTimeDropdownOpen] = useState(false);
  const [isCookTimeDropdownOpen, setIsCookTimeDropdownOpen] = useState(false);
  const [prepTimeFilter, setPrepTimeFilter] = useState<string[]>([]);
  const [cookTimeFilter, setCookTimeFilter] = useState<string[]>([]);

  const recipes = useMemo(() => {
    if (cookTimeFilter.length === 0 && prepTimeFilter.length === 0) {
      return items.slice();
    }

    return items.filter(
      (item) =>
        cookTimeFilter.includes(`${item.cookMinutes} minutes`) ||
        prepTimeFilter.includes(`${item.prepMinutes} minutes`)
    );
  }, [items, cookTimeFilter, prepTimeFilter]);

  const togglePrepTimeFilterOption = (option: string) => {
    setPrepTimeFilter((currentFilters) => {
      return currentFilters.includes(option) ? currentFilters.filter((filter) => filter !== option) : [...currentFilters, option];
    });
  };

  const clearPrepTimeFilter = () => {
    setPrepTimeFilter([]);
  };

  const toggleCookTimeFilterOption = (option: string) => {
    setCookTimeFilter((currentFilters) => {
      return currentFilters.includes(option) ? currentFilters.filter((filter) => filter !== option) : [...currentFilters, option];
    });
  };

  const clearCookTimeFilter = () => {
    setCookTimeFilter([]);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!filtersRef.current) {
        return;
      }

      if (!filtersRef.current.contains(event.target as Node)) {
        setIsPrepTimeDropdownOpen(false);
        setIsCookTimeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleRecipeSelect = (id: number) => {
    setSelectedRecipeId(id);
    navigate(`/recipe/${id}`, { state: { id } });
  };

  return (
    <div id="recipes-page" className="relative flex w-full flex-col items-start bg-nuetral-100">
      <div id="navbar" className="w-full" />

      <div id="content-container" className="flex w-full flex-col items-start gap-3 px-4 py-12">
        <h2 id="subtitle" className="w-full text-left text-nuetral-900">
          Explore our simple, healthy recipes
        </h2>
        <p id="description" className="w-full text-nuetral-800">
          Discover eight quick, whole-food dishes that fit real-life 
          schedules and taste amazing. Use the search bar to find a 
          recipe by name or ingredient, or simply scroll the list and 
          let something delicious catch your eye.
        </p>
      </div>

      <div id="recipe-list" className="flex w-full flex-col items-start gap-6 px-4 pb-12">
        <div id="filter-bar" className="flex w-full flex-col items-start justify-center gap-3">
          <div id="filters" ref={filtersRef} className="flex w-full flex-col items-start justify-center gap-3">
            <button
              id="prep-time-select-button"
              type="button"
              aria-expanded={isPrepTimeDropdownOpen}
              aria-controls="prep-time-dropdown-menu"
              onClick={() => setIsPrepTimeDropdownOpen((isOpen) => !isOpen)}
              className="flex h-11.75 w-full items-center justify-center gap-2 rounded-card border border-nuetral-200 bg-neutral-0 px-4 py-2.5">
              <span id="prep-time-label" className="text-[18px] leading-[150%] font-semibold tracking-[-0.3px] text-nuetral-900">
                Max Prep time
              </span>
              <img
                id="prep-time-down"
                src={chevronDownIcon}
                alt={`${isPrepTimeDropdownOpen ? 'Close Dropdown' : 'Open Dropdown'}`}
                aria-hidden="true"
                className={`h-5 w-5 transition-transform ${isPrepTimeDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isPrepTimeDropdownOpen && (
              <div id="prep-time-dropdown-menu" className="flex w-full flex-col gap-3 rounded-card border border-nuetral-200 bg-neutral-0 p-4">
                <div id="prep-time-options" className="flex flex-col gap-3">
                  {prepTimeOptions.map((option) => (
                    <label key={option} className="flex cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={prepTimeFilter.includes(option)}
                        onChange={() => togglePrepTimeFilterOption(option)}
                        className="peer sr-only"
                      />
                      <span className="relative h-5 w-5 rounded-full border border-nuetral-600 after:absolute after:left-1/2 after:top-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:content-[''] peer-checked:border-nuetral-900 peer-checked:after:bg-nuetral-900" />
                      <span className="text-preset-9 text-nuetral-900">{option}</span>
                    </label>
                  ))}
                </div>

                <button
                  id="prep-time-clear-tag"
                  type="button"
                  onClick={clearPrepTimeFilter}
                  className="self-start py-1 text-preset-9 text-nuetral-900">
                  Clear
                </button>
              </div>
            )}

            <button
              id="cook-time-select-button"
              type="button"
              aria-expanded={isCookTimeDropdownOpen}
              aria-controls="cook-time-dropdown-menu"
              onClick={() => setIsCookTimeDropdownOpen((isOpen) => !isOpen)}
              className="flex h-11.75 w-full items-center justify-center gap-2 rounded-card border border-nuetral-200 bg-neutral-0 px-4 py-2.5">
              <span id="cook-time-label" className="font-nunito text-[18px] leading-[150%] font-semibold tracking-[-0.3px] text-nuetral-900">
                Max Cook time
              </span>
              <img
                id="cook-time-down"
                src={chevronDownIcon}
                alt={`${isCookTimeDropdownOpen ? 'Close Dropdown' : 'Open Dropdown'}`}
                aria-hidden="true"
                className={`h-5 w-5 transition-transform ${isCookTimeDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isCookTimeDropdownOpen && (
              <div id="cook-time-dropdown-menu" className="flex w-full flex-col gap-3 rounded-card border border-nuetral-200 bg-neutral-0 p-4">
                <div id="cook-time-options" className="flex flex-col gap-3">
                  {cookTimeOptions.map((option) => (
                    <label key={option} className="flex cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={cookTimeFilter.includes(option)}
                        onChange={() => toggleCookTimeFilterOption(option)}
                        className="peer sr-only"
                      />
                      <span className="relative h-5 w-5 rounded-full border border-nuetral-600 after:absolute after:left-1/2 after:top-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:content-[''] peer-checked:border-nuetral-900 peer-checked:after:bg-nuetral-900" />
                      <span className="text-preset-9 text-nuetral-900">{option}</span>
                    </label>
                  ))}
                </div>

                <button
                  id="cook-time-clear-tag"
                  type="button"
                  onClick={clearCookTimeFilter}
                  className="self-start py-1 text-preset-9 text-nuetral-900">
                  Clear
                </button>
              </div>
            )}
          </div>
        </div>

        {recipes.map((item) => (
          <RecipeCard key={item.id} item={item} viewRecipe={handleRecipeSelect} />
        ))}
      </div>


    </div>
  );
}

export default RecipesPage;
