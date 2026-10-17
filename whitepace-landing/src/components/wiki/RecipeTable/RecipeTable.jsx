import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './RecipeTable.css';

const hideBrokenImage = (e) => {
  e.currentTarget.style.visibility = 'hidden';
};

// Таблица «Результат / Ингредиенты / Станция». Ингредиенты — ссылки на страницы предметов
function RecipeTable({ result, ingredients, stationLabel, t }) {
  return (
    <div className="recipe-wrap">
      <table className="recipe">
        <thead>
          <tr>
            <th>{t.item.craft.result}</th>
            <th>{t.item.craft.ingredients}</th>
            <th>{t.item.craft.station}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span className="recipe__item">
                <img src={result.imageUrl} alt="" width="32" height="32" onError={hideBrokenImage} />
                {result.title}
              </span>
            </td>
            <td>
              <ul className="recipe__list">
                {ingredients.map((ing) => (
                  <li key={ing.item.id}>
                    <Link className="recipe__item recipe__link" to={`/item/${ing.item.id}`}>
                      <img src={ing.item.imageUrl} alt="" width="32" height="32" onError={hideBrokenImage} />
                      {ing.item.title}
                      {ing.amount > 1 && <span className="recipe__amount"> ({ing.amount})</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </td>
            <td>{stationLabel}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

RecipeTable.propTypes = {
  result: PropTypes.object.isRequired,
  ingredients: PropTypes.arrayOf(PropTypes.shape({ item: PropTypes.object.isRequired, amount: PropTypes.number })).isRequired,
  stationLabel: PropTypes.string.isRequired,
  t: PropTypes.object.isRequired,
};

export default RecipeTable;
