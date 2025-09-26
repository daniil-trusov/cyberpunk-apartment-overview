import { ArrowRightIcon } from '@/assets/icons';
import { ButtonStyled } from '@/components/shared';

type Props = {
  isTransitioning: boolean;
  scrollToNext: () => void;
  scrollToPrev: () => void;
};

export const Navigation: React.FC<Props> = ({
  isTransitioning,
  scrollToNext,
  scrollToPrev,
}) => {
  return (
    <nav className="absolute top-1/2 right-0 left-0 z-10">
      <div className="absolute top-1/2 left-4">
        <ButtonStyled
          className="-scale-x-100 transform hover:-scale-x-110 hover:scale-y-110"
          variant="nav"
          textColor="yellow"
          onClick={() => scrollToPrev()}
          disabled={isTransitioning}
        >
          <ArrowRightIcon className="h-full w-full" />
        </ButtonStyled>
      </div>

      <div className="absolute top-1/2 right-4">
        <ButtonStyled
          variant="nav"
          textColor="yellow"
          onClick={() => scrollToNext()}
          disabled={isTransitioning}
        >
          <ArrowRightIcon className="h-full w-full" />
        </ButtonStyled>
      </div>
    </nav>
  );
};
