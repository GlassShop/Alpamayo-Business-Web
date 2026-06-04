/**
 * @fileoverview Shared shell loader for Vidriería Alpamayo.
 *
 * Mounts shared HTML partials and then loads the shared behaviour scripts
 * that depend on those elements being present in the DOM.
 *
 * @module shared/components
 */

(function initSharedComponents() {
  const currentScript = document.currentScript;
  if (!currentScript) return;

  const sharedDirUrl = new URL('./', currentScript.src);
  const siteRootUrl = new URL('../../../../', sharedDirUrl);
  const partialsDirUrl = new URL('../../html/partials/', sharedDirUrl);

  const componentUrls = {
    header: new URL('header.html', partialsDirUrl).toString(),
    footer: new URL('footer.html', partialsDirUrl).toString(),
  };

  const sharedScriptUrls = [
    new URL('site.js', sharedDirUrl).toString(),
    new URL('navigation.js', sharedDirUrl).toString(),
  ];

  function resolveRootTokens(html) {
    return html.replaceAll('@root/', siteRootUrl.toString());
  }

  async function mountComponent(slot) {
    const componentName = slot.dataset.siteComponent;
    const componentUrl = componentUrls[componentName];
    if (!componentUrl) return;

    const response = await fetch(componentUrl, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`No se pudo cargar el componente ${componentName}`);
    }

    slot.outerHTML = resolveRootTokens(await response.text());
  }

  function loadScriptOnce(url) {
    const existing = document.querySelector(`script[data-shared-script="${url}"]`);
    if (existing) return Promise.resolve();

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.dataset.sharedScript = url;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`No se pudo cargar ${url}`));
      document.body.appendChild(script);
    });
  }

  async function mountShell() {
    const slots = Array.from(document.querySelectorAll('[data-site-component]'));

    try {
      await Promise.all(slots.map(mountComponent));
      for (const scriptUrl of sharedScriptUrls) {
        await loadScriptOnce(scriptUrl);
      }
      document.documentElement.dataset.siteShell = 'ready';
      document.dispatchEvent(new CustomEvent('site:shell-ready'));
    } catch (error) {
      console.error(error);
    }
  }

  mountShell();
})();