import { CyberpunkLogo } from '@/assets/graphics';
import { MenuIcon } from '@/assets/icons';
import { ButtonStyled } from '@/components/shared';

type Props = {
  openMenu: () => void;
};

export const Header: React.FC<Props> = ({ openMenu }) => {
  return (
    <header className="absolute top-0 right-0 left-0 z-10">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="h-12 md:h-16">
          <CyberpunkLogo className="h-full w-full" />
        </div>

        <ButtonStyled
          className="top-8 right-4"
          variant="nav"
          textColor="yellow"
          onClick={openMenu}
        >
          <MenuIcon className="h-full w-full" />
        </ButtonStyled>
      </div>
    </header>
  );
};
