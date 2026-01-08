export function createDomGetter(appName: string, preferredId: string) {
  return () => {
    const baseMount = document.getElementById('single-spa-application:@bytebank/base');

    if (baseMount) {
      const main = baseMount.querySelector('main') || baseMount;
      let container = main.querySelector(`#${preferredId}`);
      if (!container) {
        container = document.createElement('div');
        container.id = preferredId;
        main.appendChild(container);
      }
      return container;
    }

    let fallback = document.getElementById(`single-spa-application:${appName}`);
    if (!fallback) {
      fallback = document.createElement('div');
      fallback.id = `single-spa-application:${appName}`;
      document.body.appendChild(fallback);
    }
    return fallback;
  };
}
