import { ReadIcon } from '@/assets/icons';
import { ParallaxBackground } from '@/components/ParallaxBackground';
import { ButtonStyled } from '@/components/shared';
import type { ItemInfo, SectionInfo } from '@/types';

type Props = {
  sectionInfo: SectionInfo;
  parallaxActive?: boolean;
  onSelectItem: (item: ItemInfo) => void;
  onStartQuiz?: () => void;
};

export const Section: React.FC<Props> = ({
  sectionInfo,
  parallaxActive = true,
  onSelectItem,
  onStartQuiz,
}) => {
  const { title, subtitle, description, background, items } = sectionInfo;

  return (
    <ParallaxBackground background={background} active={parallaxActive}>
      <div className="absolute bottom-4 left-4 max-w-128 space-y-6 rounded-xs border border-yellow-300 bg-neutral-900/80 px-6 py-8">
        <div className="flex w-full items-baseline justify-between">
          <h2 className="text-2xl font-bold text-yellow-300 uppercase">
            {title}
          </h2>
          <p className="text-sm text-gray-300">{subtitle}</p>
        </div>

        <p className="text-base text-white">{description}</p>
      </div>

      {onStartQuiz && (
        <ButtonStyled
          className="absolute bottom-[calc(50%-24px)] left-[calc(50%-116px)]"
          variant="regular"
          textColor="yellow"
          onClick={onStartQuiz}
        >
          Start Quiz
        </ButtonStyled>
      )}

      {items.map((item) => (
        <ButtonStyled
          key={item.title}
          className="pointer-events-auto absolute z-10 flex items-center justify-center gap-2"
          onClick={() => onSelectItem(item)}
          style={{ left: `${item.position.x}%`, top: `${item.position.y}%` }}
        >
          <div className="h-6 w-6">
            <ReadIcon className="h-full w-full" />
          </div>

          <span className="text-lg font-bold">{item.title}</span>
        </ButtonStyled>
      ))}
    </ParallaxBackground>
  );
};
