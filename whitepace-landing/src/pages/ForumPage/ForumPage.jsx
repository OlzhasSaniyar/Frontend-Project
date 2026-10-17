import { useEffect } from 'react';
import CommentsSection from '../../components/sections/CommentsSection/CommentsSection';
import { useLanguage } from '../../context/LanguageContext';

function ForumPage() {
  const { ui } = useLanguage();

  useEffect(() => {
    document.title = ui.forum.pageTitle;
  }, [ui]);

  return (
    <div className="portal-grid">
      <CommentsSection id="forum" span={12} />
    </div>
  );
}

export default ForumPage;
