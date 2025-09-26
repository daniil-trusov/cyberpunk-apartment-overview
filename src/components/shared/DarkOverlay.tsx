import { CloseIcon } from '@/assets/icons';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';

type Props = {
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
};

export const DarkOverlay: React.FC<Props> = ({
  children,
  className,
  onClose,
}) => {
  return (
    <AnimatePresence>
      <motion.div
        className={clsx(
          'fixed inset-0 z-50 flex items-center justify-center bg-black/80',
          className
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {onClose && (
          <motion.button
            className="absolute top-7 right-8 h-10 w-16 bg-[url('@/assets/graphics/btn_nav.svg')] p-2 text-white transition-all duration-300 ease-in-out hover:scale-110"
            onClick={onClose}
          >
            <CloseIcon className="h-full w-full" />
          </motion.button>
        )}

        {children}
      </motion.div>
    </AnimatePresence>
  );
};
