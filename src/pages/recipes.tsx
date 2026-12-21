import { useEffect, useMemo, useRef, useState } from 'react';
import RecipeCard from '../components/recipe-card';
import chevronDownIcon from '../assets/images/icon-chevron-down.svg';
import searchIcon from '../assets/images/icon-search.svg';
import type { Recipe } from '../types/recipe';

const prepTimeOptions = ['0 minutes', '5 minutes', '10 minutes'];
const cookTimeOptions = ['0 minutes', '5 minutes', '10 minutes','15 minutes', '20 minutes'];

function RecipesPage({ items }: { items: Recipe[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const [isPrepTimeDropdownOpen, setIsPrepTimeDropdownOpen] = useState(false);
  const [isCookTimeDropdownOpen, setIsCookTimeDropdownOpen] = useState(false);
  const [prepTimeFilter, setPrepTimeFilter] = useState<string[]>([]);
  const [cookTimeFilter, setCookTimeFilter] = useState<string[]>([]);

  const recipes = useMemo(() => {
    if (cookTimeFilter.length === 0 && prepTimeFilter.length === 0 && searchQuery === '') {
      return items.slice();
    }

    return items.filter(
      (item) =>
        (cookTimeFilter.includes(`${item.cookMinutes} minutes`) ||
        prepTimeFilter.includes(`${item.prepMinutes} minutes`)) &&
        (item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some(ingredient => ingredient.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [items, cookTimeFilter, prepTimeFilter, searchQuery]);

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
        <div id="filter-bar" className="flex w-full flex-col justify-center lg:flex-row lg:justify-between items-start gap-3">
          <div id="filters" ref={filtersRef} className="flex w-full flex-col lg:flex-row items-start justify-center lg:justify-start gap-3">
            <div id="prep-time-filter" className="relative flex w-full lg:w-45.25 flex-col gap-3">
              {/* Background mask */}
              {isPrepTimeDropdownOpen && (
                <div
                  className="fixed inset-0 z-40 bg-neutral-100/40"
                  onClick={() => setIsPrepTimeDropdownOpen((isPrepTimeDropdownOpen) => !isPrepTimeDropdownOpen)}
                  aria-hidden="true"
                />
              )}

              <button
                id="prep-time-select-button"
                type="button"
                aria-expanded={isPrepTimeDropdownOpen}
                aria-controls="prep-time-dropdown-menu"
                onClick={() => setIsPrepTimeDropdownOpen((isOpen) => !isOpen)}
                className={`relative ${isPrepTimeDropdownOpen ? "z-50" : ""} flex h-11.75 w-full items-center justify-center gap-2 rounded-card border border-nuetral-200 bg-neutral-0 px-4 py-2.5 transition-colors duration-200 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-200`}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setIsPrepTimeDropdownOpen(false);
                }}>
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
                <div 
                  id="prep-time-dropdown-menu" 
                  className="absolute top-full left-0 z-50 mt-2 flex w-full lg:w-45.25 flex-col gap-3 rounded-card border border-nuetral-200 bg-neutral-0 p-4"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setIsPrepTimeDropdownOpen(false);
                  }} >
                  <div id="prep-time-options" className="flex flex-col gap-3">
                    {prepTimeOptions.map((option) => (
                      <label key={option} className="flex cursor-pointer items-center gap-3 rounded-sm transition-colors duration-200 hover:text-neutral-600 active:text-neutral-700">
                        <input
                          type="checkbox"
                          checked={prepTimeFilter.includes(option)}
                          onChange={() => togglePrepTimeFilterOption(option)}
                          className="peer sr-only"
                        />
                        <span className="relative h-5 w-5 rounded-full border border-nuetral-600 transition-colors duration-200 after:absolute after:left-1/2 after:top-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:content-[''] peer-checked:border-nuetral-900 peer-checked:after:bg-nuetral-900 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-neutral-900 peer-focus-visible:ring-offset-2" />
                        <span className="text-preset-9 text-nuetral-900">{option}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    id="prep-time-clear-tag"
                    type="button"
                    onClick={clearPrepTimeFilter}
                    className="self-start py-1 text-preset-9 text-nuetral-900 transition-colors duration-200 hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:text-neutral-700">
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div id="cook-time-filter" className="relative flex w-full lg:w-46 flex-col gap-3">
              {/* Background mask */}
              {isCookTimeDropdownOpen && (
                <div
                  className="fixed inset-0 z-40 bg-neutral-100/40"
                  onClick={() => setIsCookTimeDropdownOpen((isCookTimeDropdownOpen) => !isCookTimeDropdownOpen)}
                  aria-hidden="true"
                />
              )}

              <button
                id="cook-time-select-button"
                type="button"
                aria-expanded={isCookTimeDropdownOpen}
                aria-controls="cook-time-dropdown-menu"
                onClick={() => setIsCookTimeDropdownOpen((isOpen) => !isOpen)}
                className={`flex ${isCookTimeDropdownOpen ? "z-50" : ""} h-11.75 w-full items-center justify-center gap-2 rounded-card border border-nuetral-200 bg-neutral-0 px-4 py-2.5 transition-colors duration-200 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:bg-neutral-200`}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setIsCookTimeDropdownOpen(false);
                }} >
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
                <div 
                  id="cook-time-dropdown-menu" 
                  className="absolute top-full left-0 z-50 mt-2flex w-full flex-col gap-3 rounded-card border border-nuetral-200 bg-neutral-0 p-4"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setIsCookTimeDropdownOpen(false);
                  }} >
                  <div id="cook-time-options" className="flex flex-col gap-3">
                    {cookTimeOptions.map((option) => (
                      <label key={option} className="flex cursor-pointer items-center gap-3 rounded-sm transition-colors duration-200 hover:text-neutral-600 active:text-neutral-700">
                        <input
                          type="checkbox"
                          checked={cookTimeFilter.includes(option)}
                          onChange={() => toggleCookTimeFilterOption(option)}
                          className="peer sr-only"
                        />
                        <span className="relative h-5 w-5 rounded-full border border-nuetral-600 transition-colors duration-200 after:absolute after:left-1/2 after:top-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:content-[''] peer-checked:border-nuetral-900 peer-checked:after:bg-nuetral-900 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-neutral-900 peer-focus-visible:ring-offset-2" />
                        <span className="text-preset-9 text-nuetral-900">{option}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    id="cook-time-clear-tag"
                    type="button"
                    onClick={clearCookTimeFilter}
                    className="self-start py-1 text-preset-9 text-nuetral-900 transition-colors duration-200 hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 active:text-neutral-700">
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>
          <div id="search-bar" className="relative flex items-center py-2.5 px-4 w-full lg:w-77.5 gap-2 border border-neutral-200 rounded-[10px]">  
            <img
              src={searchIcon}
              alt="Search"
              aria-hidden="true"
              className="absolute left-4 top-1/2 h-5 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search by name or ingredient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-8 w-full focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
            />
          </div>
        </div>

        <ul className="flex w-full flex-col items-start gap-6 lg:flex-row lg:flex-wrap">
          {recipes.map((item) => (
            <li key={item.id} className="w-full lg:w-94">
              <RecipeCard item={item} />
            </li>
          ))}
        </ul>
      </div>


    </div>
  );
}

export default RecipesPage;
