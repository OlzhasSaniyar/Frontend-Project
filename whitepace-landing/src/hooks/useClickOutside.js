import { useEffect } from 'react';

function useClickOutside(ref, isActive, onOutside) {
  useEffect(() => {
    if (!isActive) return undefined;
    const handleMouseDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onOutside();
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [ref, isActive, onOutside]);
}

export default useClickOutside;
