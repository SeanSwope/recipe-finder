import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import logo from '../assets/images/logo.svg';
import menuIcon from '../assets/images/icon-hamburger-menu.svg';

function NavBar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const browseRecipes = () => {
    // Navigate to recipes page logic here
    navigate("/recipes");
    closeMenu();
  };

  return ( 
    <>
      <div className="box-border flex h-18 w-full items-center justify-between border-b border-neutral-300 p-4">
        <a href="/" className="h-fit w-fit">
          <img
            src={logo}
            alt="Healthy Recipe Finder"
            className="h-8 shrink-0"
          />
        </a>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-neutral-300 lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}>
          <img className="w-4.5 h-4" src={menuIcon} alt="" aria-hidden="true" />
        </button>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/recipes">Recipes</Link></li>
          </ul>
        </nav>
      </div>

      {isMenuOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-black/30"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute right-4 left-4 top-full z-50 rounded-lg bg-white px-6 py-6 shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-4">
              <li><Link className="block" to="/" onClick={closeMenu}>Home</Link></li>
              <li><Link className="block" to="/about" onClick={closeMenu}>About</Link></li>
              <li><Link className="block" to="/recipes" onClick={closeMenu}>Recipes</Link></li>
            </ul>
            <button
              type="button"
              className="mt-4 w-full rounded-lg bg-black text-white px-10 py-2 text-center"
              onClick={browseRecipes}>
              Browse Recipes
            </button>
          </nav>
        </>
      )}
    </>
   );
}

export default NavBar;
