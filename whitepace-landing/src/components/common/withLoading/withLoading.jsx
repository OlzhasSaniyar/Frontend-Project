import Loader from '../Loader/Loader';

function withLoading(Component) {
  function WithLoading({ isLoading, loadingLabel, ...props }) {
    if (isLoading) return <Loader label={loadingLabel} />;
    return <Component {...props} />;
  }

  WithLoading.displayName = `withLoading(${Component.displayName ?? Component.name ?? 'Component'})`;
  return WithLoading;
}

export default withLoading;
