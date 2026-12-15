import { describe, expect, it } from 'vitest';
import { formatPlaceName } from './formatPlaceName';

describe('formatPlaceName', () => {
	it('rounds raw coordinates for display', () => {
		expect(formatPlaceName('5.30048141243573,-4.002621714683443')).toBe('5.30048,-4.00262');
	});

	it('keeps regular names unchanged', () => {
		expect(formatPlaceName('Darmstadt Hbf')).toBe('Darmstadt Hbf');
		expect(formatPlaceName('Gleis 1, 2')).toBe('Gleis 1, 2');
	});

	it('handles missing names', () => {
		expect(formatPlaceName(undefined)).toBeUndefined();
		expect(formatPlaceName('')).toBe('');
	});
});
