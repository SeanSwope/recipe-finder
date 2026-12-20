import tiktokIcon from '../assets/images/icon-tiktok.svg';
import instagramIcon from '../assets/images/icon-instagram.svg';
import blueskyIcon from '../assets/images/icon-bluesky.svg';

function Footer() {
  return (
    <div className="flex flex-col justify-center md:flex-row md:justify-between w-full mx-auto py-4 md:px-8 md:py-10">
      <nav aria-label="Social media" className="flex justify-center w-full gap-8 mb-2 md:justify-start">
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok">
          <img src={tiktokIcon} alt="TikTok" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">
          <img src={instagramIcon} alt="Instagram" />
        </a>
        <a href="https://bsky.social" target="_blank" rel="noopener noreferrer" title="Bluesky">
          <img src={blueskyIcon} alt="Bluesky" />
        </a>
      </nav>
      <div className="flex justify-center w-full gap-2 md:justify-end">
        <p className="text-preset-9">
          Made with <span aria-hidden="true">❤️</span><span className="sr-only"> love</span> and{' '}
          <span aria-hidden="true">🥑</span><span className="sr-only"> avocado</span>
        </p>
      </div>
    </div>
  )
}

export default Footer;