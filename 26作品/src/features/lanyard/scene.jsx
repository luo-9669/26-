import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard';

export function mount(container) {
  const root = createRoot(container);
  return {
    render(props) { root.render(<Lanyard {...props} />); },
    unmount() { root.unmount(); },
  };
}
