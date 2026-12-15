const COORDINATE_DISPLAY_PRECISION = 5; // ~1m, enough for display

const COORDINATE_PAIR = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;

const roundForDisplay = (v: string) => Number(Number(v).toFixed(COORDINATE_DISPLAY_PRECISION));

/**
 * Shortens raw "lat,lng" place names for display.
 * Other names are returned unchanged.
 */
export function formatPlaceName(name: string | undefined): string | undefined {
	if (!name) {
		return name;
	}
	const m = name.match(COORDINATE_PAIR);
	if (!m) {
		return name;
	}
	return `${roundForDisplay(m[1])},${roundForDisplay(m[2])}`;
}
