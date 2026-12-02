import PropTypes from 'prop-types';
import useFetch from '../../../hooks/useFetch';

function DataLoader({ loadData, cacheKey, children }) {
  const { data, loading, error, refetch } = useFetch(cacheKey ?? loadData, loadData);
  return children(data, loading, error, refetch);
}

DataLoader.propTypes = {
  loadData: PropTypes.func.isRequired,
  cacheKey: PropTypes.string,
  children: PropTypes.func.isRequired,
};

export default DataLoader;
