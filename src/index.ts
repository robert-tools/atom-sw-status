export const hideAll = () => {
    document
        .querySelectorAll<HTMLElement>('.sw-status')
        .forEach((el: HTMLElement) => (el.hidden = true));
};
export const setStatus = (id: string, text: string) => {
    hideAll();
    const element = document.getElementById(id);
    const version = document.getElementById('sw-version');
    if (element) element.hidden = false;
    if (version) version.textContent = text;
};
const checkServiceWorker = () => {
    const controller = navigator.serviceWorker.controller;

    setStatus('sw-waiting', 'waiting');
    controller?.postMessage({ type: 'GET_VERSION' });
};

export const activateServiceWorkerCheck = () => {
    // initial state
    setStatus('sw-not-supported', 'not available');

    if ('serviceWorker' in navigator) {
        const sw = navigator.serviceWorker;
        sw.addEventListener('message', (event) => {
            if (event.data?.type === 'SW_VERSION') {
                setStatus('sw-available', `v${event.data.version}`);
            }
        });

        sw.addEventListener('controllerchange', checkServiceWorker);

        checkServiceWorker();
    }
};
