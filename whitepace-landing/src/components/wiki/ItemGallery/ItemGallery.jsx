import { useState } from 'react';
import PropTypes from 'prop-types';
import Modal from '../../ui/Modal/Modal';
import './ItemGallery.css';

// Галерея артов: картинки, которые не загрузились, просто скрываются
function ItemGallery({ images, title, t }) {
  const [failed, setFailed] = useState([]);
  const [openedSrc, setOpenedSrc] = useState(null);
  const visible = images.filter((src) => !failed.includes(src));

  if (visible.length === 0) return <p className="gallery__empty">{t.item.galleryEmpty}</p>;

  return (
    <>
      <ul className="gallery">
        {visible.map((src, index) => (
          <li key={src}>
            <button className="gallery__btn" onClick={() => setOpenedSrc(src)} aria-label={`${t.item.galleryOpen} ${index + 1}`}>
              <img src={src} alt={`${title} — ${index + 1}`} loading="lazy" onError={() => setFailed((prev) => [...prev, src])} />
            </button>
          </li>
        ))}
      </ul>
      <Modal isOpen={openedSrc !== null} title={title} onClose={() => setOpenedSrc(null)} t={t.modal}>
        {openedSrc && <img className="gallery__full" src={openedSrc} alt={title} />}
      </Modal>
    </>
  );
}

ItemGallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  t: PropTypes.object.isRequired,
};

export default ItemGallery;
