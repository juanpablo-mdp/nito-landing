import { renderToString } from 'react-dom/server';
import App from './App';
export { resources } from './resources';

export function render(path = '/') {
  return renderToString(<App path={path} />);
}
