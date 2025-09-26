import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';

type Props = {
  isTransitioning: boolean;
  children: React.ReactNode;
  scrollToNext: () => void;
  scrollToPrev: () => void;
  onOpenMenu: () => void;
};

export const Layout: React.FC<Props> = ({
  isTransitioning,
  children,
  scrollToNext,
  scrollToPrev,
  onOpenMenu,
}) => {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Header openMenu={onOpenMenu} />

      <Navigation
        isTransitioning={isTransitioning}
        scrollToPrev={scrollToPrev}
        scrollToNext={scrollToNext}
      />

      <main className="absolute inset-0">{children}</main>

      <Footer />
    </div>
  );
};
