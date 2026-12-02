/**
 * 🧪 testing module
 * @version 1.0.0
 * @date 2026-12-02
 * @license 
 * @author Robert Willemelis <github.com/willi84>
 */
import { sample } from './index';

describe('@robert.tools/atom-sw-status', () => {
    it('should return a atom-sw-status string', () => {
        expect(sample('hello')).toBe('sample: hello');
    });

    it('should return a atom-sw-status string with empty input', () => {
        expect(sample('')).toBe('sample: ');
    });
});
