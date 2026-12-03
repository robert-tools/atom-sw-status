/**
 * @jest-environment jsdom
 */

import { activateServiceWorkerCheck, hideAll, setStatus } from './index';

const query = (selector: string) =>
    document.querySelector<HTMLElement>(selector);

const PROP = (obj: any, prop: string, value: any, configurable = false) =>
    Object.defineProperty(obj, prop, { configurable, value });

describe('✅ hideAll()', () => {
    const original = document.body.innerHTML;
    beforeEach(() => {
        document.body.innerHTML = `
            <span class="sw-status" id="sw-available" hidden>🟢 available <span id="sw-version"></span></span>
            <span class="sw-status" id="sw-unavailable" hidden>🔴 not available</span>
            <span class="sw-status" id="sw-waiting" hidden>🟠 waiting</span>
            <span class="sw-status" id="sw-not-supported">⚪ not supported</span>
        `;
    });
    afterEach(() => {
        document.body.innerHTML = original;
    });
    describe('hideAll', () => {
        const FN = hideAll;
        it('should hide all status elements', () => {
            FN();
            expect(query(`#sw-available`)?.hidden).toBe(true);
            expect(query(`#sw-unavailable`)?.hidden).toBe(true);
            expect(query(`#sw-waiting`)?.hidden).toBe(true);
            expect(query(`#sw-not-supported`)?.hidden).toBe(true);
        });
    });

    describe('✅ setStatus()', () => {
        const FN = setStatus;
        it('should set the status element and hide others', () => {
            // This test will be implemented later
            FN('sw-waiting', 'waiting');
            expect(query(`#sw-available`)?.hidden).toBe(true);
            expect(query(`#sw-unavailable`)?.hidden).toBe(true);
            expect(query(`#sw-waiting`)?.hidden).toBe(false);
            expect(query(`#sw-not-supported`)?.hidden).toBe(true);
        });
        it('should set the status element and hide others', () => {
            // This test will be implemented later
            FN('sw-available', '1.2.3');
            expect(query(`#sw-available`)?.hidden).toBe(false);
            expect(query(`#sw-unavailable`)?.hidden).toBe(true);
            expect(query(`#sw-waiting`)?.hidden).toBe(true);
            expect(query(`#sw-not-supported`)?.hidden).toBe(true);
            expect(query(`#sw-version`)?.textContent).toBe('1.2.3');
        });
    });
    describe('activateServiceWorkerCheck()', () => {
        const FN = activateServiceWorkerCheck;
        it('should initialize the service worker status', () => {
            // default status
            expect(query(`#sw-available`)?.hidden).toBe(true);
            expect(query(`#sw-unavailable`)?.hidden).toBe(true);
            expect(query(`#sw-waiting`)?.hidden).toBe(true);
            expect(query(`#sw-not-supported`)?.hidden).toBe(false); // default
            FN();
        });
        it('should update the status elements based on service worker messages', () => {
            const serviceWorker = new EventTarget() as ServiceWorkerContainer;
            const postMessage = jest.fn();

            PROP(serviceWorker, 'controller', { postMessage });
            PROP(navigator, 'serviceWorker', serviceWorker, true);

            FN();

            expect(query('#sw-waiting')?.hidden).toBe(false);
            expect(postMessage).toHaveBeenCalledWith({ type: 'GET_VERSION' });

            serviceWorker.dispatchEvent(
                new MessageEvent('message', {
                    data: {
                        type: 'SW_VERSION',
                        version: '1.2.3',
                    },
                })
            );

            expect(query('#sw-available')?.hidden).toBe(false);
            expect(query('#sw-unavailable')?.hidden).toBe(true);
            expect(query('#sw-waiting')?.hidden).toBe(true);
            expect(query('#sw-not-supported')?.hidden).toBe(true);
            expect(query('#sw-version')?.textContent).toBe('v1.2.3');
        });
    });
});
