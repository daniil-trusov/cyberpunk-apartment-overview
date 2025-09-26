import { CDPRojectLogo, CyberpunkLogo } from '@/assets/graphics';

export const Footer = () => {
  return (
    <footer className="absolute right-4 bottom-4 z-10 max-[391px]:left-4">
      <div className="flex h-11 items-stretch text-yellow-300 md:h-12">
        <div className="flex items-center justify-center border border-r-0 border-yellow-200 px-2 py-1">
          <a
            href="https://www.cdprojektred.com/en"
            rel="noopener noreferrer"
            target="_blank"
            className="h-full w-full transition-all duration-300 ease-in-out hover:scale-105"
          >
            <CDPRojectLogo className="h-full w-full" />
          </a>
        </div>

        <div className="flex items-center justify-center border border-r-0 border-yellow-200 px-2 py-1">
          <a
            href="https://www.cyberpunk.net/id/en/"
            rel="noopener noreferrer"
            target="_blank"
            className="h-full w-full transition-all duration-300 ease-in-out hover:scale-105"
          >
            <CyberpunkLogo className="h-full w-full" />
          </a>
        </div>

        <div className="flex items-center border border-yellow-200 px-2 py-1">
          <p className="text-xs whitespace-nowrap">
            Cyberpunk 2077® | © Daniil Trusov
          </p>
        </div>
      </div>
    </footer>
  );
};
