import PropTypes from 'prop-types';
import './Card.css';

function Card({ title, subtitle, size = 'medium', media, footer, as: Tag = 'article', className = '', children }) {
  return (
    <Tag className={`ui-card ui-card--${size} ${className}`.trim()}>
      {media && <div className="ui-card__media">{media}</div>}
      <div className="ui-card__body">
        {title && <h3 className="ui-card__title">{title}</h3>}
        {subtitle && <p className="ui-card__subtitle">{subtitle}</p>}
        {children}
      </div>
      {footer && <div className="ui-card__footer">{footer}</div>}
    </Tag>
  );
}

Card.propTypes = {
  title: PropTypes.node,
  subtitle: PropTypes.node,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  media: PropTypes.node,
  footer: PropTypes.node,
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Card;
