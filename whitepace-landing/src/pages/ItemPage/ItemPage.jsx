import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import Button from '../../components/ui/Button/Button';
import ItemInfobox from '../../components/wiki/ItemInfobox/ItemInfobox';
import ItemGallery from '../../components/wiki/ItemGallery/ItemGallery';
import RecipeTable from '../../components/wiki/RecipeTable/RecipeTable';
import CommentsSection from '../../components/sections/CommentsSection/CommentsSection';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import { items } from '../../data/items';
import { itemDetails } from '../../data/itemDetails';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import { withTexts, format } from '../../utils/localize';
import './ItemPage.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

const RELATED_LIMIT = 6;

// Страница одного предмета: /item/:id
function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ui: t, content } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [failedMedia, setFailedMedia] = useState(null);

  const allItems = useMemo(() => withTexts(items, content.items), [content]);
  const index = allItems.findIndex((i) => String(i.id) === id);
  const item = index === -1 ? null : allItems[index];

  useEffect(() => {
    document.title = item ? format(t.item.pageTitle, { title: item.title }) : t.notFound.pageTitle;
  }, [item, t]);

  if (!item) return <NotFoundPage text={t.notFound.itemText} />;

  const extra = itemDetails[item.id] ?? {};
  const texts = { ...content.details.categories[item.category], ...content.details.items[item.id] };
  const byId = (itemId) => allItems.find((i) => i.id === itemId);

  const statRows = Object.entries(extra.stats ?? {}).map(([key, value]) => ({
    key,
    label: t.item.stats[key] ?? key,
    value: key === 'speed' ? t.item.speed[value] ?? value : value,
  }));

  const recipeIngredients = (extra.recipe?.ingredients ?? [])
    .map((ing) => ({ item: byId(ing.itemId), amount: ing.amount }))
    .filter((ing) => ing.item);

  const relatedIds = extra.related ?? allItems.filter((i) => i.category === item.category && i.id !== item.id).map((i) => i.id);
  const related = relatedIds.map(byId).filter(Boolean).slice(0, RELATED_LIMIT);

  const usage = texts.usage ?? [];
  const notes = texts.notes ?? [];
  const tips = texts.tips ?? [];
  const trivia = texts.trivia ?? [];
  const galleryImages = [item.imageUrl, ...(extra.gallery ?? [])];

  // Какие секции показывать (и в содержании тоже) — только те, где есть данные
  const sections = [
    { key: 'usage', visible: usage.length > 0 || Boolean(extra.media) },
    { key: 'crafting', visible: recipeIngredients.length > 0 },
    { key: 'notes', visible: notes.length > 0 },
    { key: 'tips', visible: tips.length > 0 },
    { key: 'trivia', visible: trivia.length > 0 },
    { key: 'gallery', visible: true },
    { key: 'related', visible: related.length > 0 },
  ].filter((s) => s.visible);

  const prevItem = allItems[index - 1];
  const nextItem = allItems[index + 1];

  const renderList = (list) => (
    <ul className="item-list">
      {list.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );

  return (
    <div className="item-page">
      <nav className="breadcrumbs" aria-label="breadcrumbs">
        <Link to="/catalog">{t.item.wikiRoot}</Link>
        <span>/</span>
        <Link to={`/catalog?category=${item.category}`}>{t.categories[item.category]}</Link>
        <span>/</span>
        <span aria-current="page">{item.title}</span>
      </nav>

      <Panel title={item.title} subtitle={item.badgeLabel} span={12}>
        <div className="item-layout">
          <article className="item-main">
            {item.isLocked && <p className="item-locked">{t.item.locked}</p>}
            {texts.quote && <p className="item-quote">«{texts.quote}»</p>}
            <p className="item-lead">{texts.intro ?? item.description}</p>

            <nav className="toc" aria-label={t.item.contents}>
              <h2 className="toc__title">{t.item.contents}</h2>
              <ol>
                {sections.map((s) => (
                  <li key={s.key}>
                    <a href={`#${s.key}`}>{t.item.sections[s.key]}</a>
                  </li>
                ))}
              </ol>
            </nav>

            {sections.map((s) => (
              <section className="item-section" id={s.key} key={s.key}>
                <h2>{t.item.sections[s.key]}</h2>

                {s.key === 'usage' && (
                  <>
                    {renderList(usage)}
                    {extra.media && failedMedia !== extra.media && (
                    <figure className="item-media">
                      <img
                        src={extra.media}
                        alt={`${item.title}: ${t.item.mediaCaption}`}
                        onError={() => setFailedMedia(extra.media)}
                      />
                      <figcaption>{t.item.mediaCaption}</figcaption>
                    </figure>
                  )}
                  </>
                )}

                {s.key === 'crafting' && (
                  <RecipeTable
                    result={item}
                    ingredients={recipeIngredients}
                    stationLabel={t.item.stations[extra.recipe.station] ?? extra.recipe.station}
                    t={t}
                  />
                )}

                {s.key === 'notes' && renderList(notes)}
                {s.key === 'tips' && renderList(tips)}
                {s.key === 'trivia' && renderList(trivia)}
                {s.key === 'gallery' && <ItemGallery images={galleryImages} title={item.title} t={t} />}

                {s.key === 'related' && (
                  <ul className="related">
                    {related.map((r) => (
                      <li key={r.id}>
                        <Link to={`/item/${r.id}`}>
                          <img src={r.imageUrl} alt="" width="40" height="40" onError={hideBrokenImage} />
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="item-nav">
              <Button text={t.item.back} variant="outline" onClick={() => navigate(-1)} />
              <div className="item-nav__arrows">
                {prevItem && <Link className="btn btn--secondary" to={`/item/${prevItem.id}`}>{t.item.prev}</Link>}
                {nextItem && <Link className="btn btn--secondary" to={`/item/${nextItem.id}`}>{t.item.next}</Link>}
              </div>
            </div>
          </article>

          <ItemInfobox
            item={item}
            categoryLabel={t.categories[item.category]}
            rows={statRows}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item)}
            t={t}
          />
        </div>
      </Panel>

      <div className="portal-grid item-comments">
        <CommentsSection id="comments" span={12} />
      </div>
    </div>
  );
}

export default ItemPage;
