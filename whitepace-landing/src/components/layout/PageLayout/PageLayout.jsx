import PropTypes from 'prop-types';
import './PageLayout.css';

function PageLayout({ header, sidebar, footer, children }) {
  return (
    <div className={sidebar ? 'page-layout page-layout--with-sidebar' : 'page-layout'}>
      {header && <header className="page-layout__header">{header}</header>}
      {sidebar && <aside className="page-layout__sidebar">{sidebar}</aside>}
      <div className="page-layout__main">{children}</div>
      {footer && <footer className="page-layout__footer">{footer}</footer>}
    </div>
  );
}

PageLayout.propTypes = {
  header: PropTypes.node,
  sidebar: PropTypes.node,
  footer: PropTypes.node,
  children: PropTypes.node.isRequired,
};

export default PageLayout;
