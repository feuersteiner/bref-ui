import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
import type { BaseSize } from '../types.js';

export interface SwitchProps extends Omit<
	HTMLInputAttributes,
	'type' | 'size' | 'checked' | 'children'
> {
	checked?: boolean;
	size?: BaseSize;
	/** Visible label rendered beside the switch; also names the control when wrapped in a <label> or referenced. */
	children?: Snippet;
	/** Decorative content rendered inside the thumb (aria-hidden). */
	thumb?: Snippet;
}
