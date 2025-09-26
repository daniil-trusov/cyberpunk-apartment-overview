import { motion } from 'motion/react';

type Props = {
  index: number;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  text: string;
};

export const TutorialItem: React.FC<Props> = ({ index, Icon, text }) => {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 text-center text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ delay: 0.2 + index * 0.1 }}
    >
      <Icon className="mb-4 h-12 w-12 text-yellow-300" />

      <p className="text-base font-medium">{text}</p>
    </motion.div>
  );
};
