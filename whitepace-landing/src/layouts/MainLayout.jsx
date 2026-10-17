import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header/Header';
import Footer from '../components/layout/Footer/Footer';
import Container from '../components/ui/Container/Container';
import Toast from '../components/ui/Toast/Toast';
import ScrollProgress from '../components/ui/ScrollProgress/ScrollProgress';
import ParallaxBanner from '../components/ui/ParallaxBanner/ParallaxBanner';
import AuthModal from '../components/auth/AuthModal/AuthModal';
import { banner } from '../data/site';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';


const HEADER_OFFSET = 80;


function MainLayout() {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
  const { pathname } = useLocation();
  const contentRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const top = contentRef.current.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className={isDarkMode ? 'app app--dark' : 'app'}>
      <ParallaxBanner src={banner.src} />
      <ScrollProgress />
      <Header />
      <main>
        <Container maxWidth={1400}>
          <div ref={contentRef}>
            <Outlet />
          </div>
        </Container>
      </main>
      <Footer />
      <AuthModal />
      <Toast message={toast} />
    </div>
  );
}

export default MainLayout;
