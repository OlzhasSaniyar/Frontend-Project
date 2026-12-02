import CommentsSection from '../../components/sections/CommentsSection/CommentsSection';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useLanguage } from '../../context/LanguageContext';

function ForumPage() {
  const { ui } = useLanguage();

  useDocumentTitle(ui.forum.pageTitle);

  return (
    <div className="portal-grid">
      <CommentsSection id="forum" span={12} />
    </div>
  );
}

export default ForumPage;
