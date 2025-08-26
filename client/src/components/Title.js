import { useEffect } from 'react';

const Title = ({ children }) => {
  useEffect(() => {
    document.title = children;
  }, [children]);
  
  return null;
};

export default Title;
