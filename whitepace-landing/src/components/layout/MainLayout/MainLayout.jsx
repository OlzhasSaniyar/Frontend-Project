import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Container from '../../common/Container/Container';
import Toast from '../../common/Toast/Toast';
import ScrollProgress from '../../common/ScrollProgress/ScrollProgress';
import ParallaxBanner from '../../common/ParallaxBanner/ParallaxBanner';
import { banner } from '../../../data/site';
import { useTheme } from '../../../context/ThemeContext';
import { useToast } from '../../../context/ToastContext';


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
      <Toast message={toast} />
    </div>
  );
}

export default MainLayout;
