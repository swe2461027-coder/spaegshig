import { ROUTES } from './routes.js';

export class Router {
  constructor(onRouteChange) {
    this.onRouteChange = onRouteChange;
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  getCurrentPath() {
    let hash = window.location.hash || '';
    // support #/cart, #cart, #!/cart
    hash = hash.replace(/^#\!?/, '');
    if (!hash) return '/';
    if (!hash.startsWith('/')) hash = '/' + hash;
    // strip trailing slash except root
    if (hash.length > 1 && hash.endsWith('/')) hash = hash.slice(0, -1);
    return hash;
  }

  navigate(path) {
    if (!path.startsWith('/')) path = '/' + path;
    if (this.getCurrentPath() === path) {
      // force re-handle when same path (e.g. category click while already on catalog)
      this.handleRoute();
      return;
    }
    window.location.hash = path;
  }

  handleRoute() {
    const path = this.getCurrentPath();
    const pageName = ROUTES[path] || 'notFound';
    this.onRouteChange(pageName, path);
  }
}
