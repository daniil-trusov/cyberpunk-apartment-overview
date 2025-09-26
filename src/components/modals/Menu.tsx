import { MapImage } from '@/assets/graphics';
import { CloseIcon } from '@/assets/icons';
import { DarkOverlay } from '@/components/shared';
import { MENU_BUTTONS } from '@/constants';
import clsx from 'clsx';
import { motion } from 'motion/react';

type Props = {
  currentSectionId: number;
  closeMenu: () => void;
  scrollToSection: (id: number) => void;
};

export const Menu: React.FC<Props> = ({
  currentSectionId,
  closeMenu,
  scrollToSection,
}) => {
  const handleClick = (sectionId: number) => {
    closeMenu();
    scrollToSection(sectionId);
  };

  return (
    <DarkOverlay className="px-16 py-8" onClose={closeMenu}>
      <motion.button
        className="absolute top-7 right-8 h-10 w-16 bg-[url('@/assets/graphics/btn_nav.svg')] p-2 text-yellow-300 transition-all duration-300 ease-in-out hover:scale-110 hover:text-yellow-100"
        onClick={closeMenu}
      >
        <CloseIcon className="h-full w-full" />
      </motion.button>

      <motion.div
        className="relative z-10 flex h-[80%] w-[80%] items-center justify-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <motion.img src={MapImage} alt="menu-map" />

        <motion.div
          className="pointer-events-none absolute inset-0"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 0.3 },
            },
            hidden: {},
          }}
        >
          {MENU_BUTTONS.map(({ title, sectionId, x, y }) => (
            <motion.button
              key={title}
              style={{ top: `${y}%`, left: `${x}%` }}
              className={clsx(
                "pointer-events-auto absolute top-4 right-4 h-12 w-58 bg-[url('@/assets/graphics/btn_primary.svg')] px-2 py-1 text-lg font-bold uppercase duration-300 ease-in-out hover:scale-110",
                currentSectionId === sectionId
                  ? 'text-yellow-300'
                  : 'text-white'
              )}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => handleClick(sectionId)}
            >
              {title}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </DarkOverlay>
  );
};
