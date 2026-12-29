<script lang="ts">
	import type { SwitchProps } from 'bref-ui/types';

	let { checked = $bindable(), size = 'medium', children, thumb, ...attributes }: SwitchProps = $props();
</script>

<span data-switch data-size={size}>
	<input {...attributes} bind:checked type="checkbox" role="switch" />
	<span data-switch-track aria-hidden="true"><span>{@render thumb?.()}</span></span>
	{#if children}<span>{@render children()}</span>{/if}
</span>

<style>
	[data-switch] {
		--track-width: 2.75rem;
		--track-height: 1.625rem;
		--thumb-size: 1.125rem;
		--inset: 0.25rem;
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		vertical-align: middle;
	}

	input {
		position: absolute;
		z-index: 1;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		opacity: 0;
		cursor: pointer;
	}

	[data-switch] > [data-switch-track] {
		--internal-tint: var(--color-foreground, black);
		--internal-strength: 48%;
		--internal-fill: color-mix(
			in srgb,
			var(--internal-tint) var(--internal-strength),
			var(--color-background, white)
		);
		--internal-border: var(--internal-fill);
		box-sizing: border-box;
		position: relative;
		flex: none;
		width: var(--track-width);
		height: var(--track-height);
		border: 1px solid var(--internal-border);
		border-radius: 999px;
		background: var(--internal-fill);
		pointer-events: none;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}

	[data-switch] > [data-switch-track] > span {
		position: absolute;
		top: 50%;
		left: var(--inset);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--thumb-size);
		height: var(--thumb-size);
		border-radius: 50%;
		background: var(--color-background, white);
		color: var(--color-foreground, black);
		box-shadow: 0 1px 2px color-mix(in srgb, var(--color-background, white) 12%, transparent);
		font-size: calc(var(--thumb-size) * 0.7);
		transform: translateY(-50%);
		transition: left 150ms ease;
	}

	input:hover:not(:disabled) + span {
		--internal-strength: 52%;
	}

	input:active:not(:disabled) + span {
		--internal-strength: 56%;
	}

	input:checked + span {
		--internal-tint: var(--color-primary, blue);
		--internal-strength: 88%;
	}

	input:checked:hover:not(:disabled) + span {
		--internal-strength: 92%;
	}

	input:checked:active:not(:disabled) + span {
		--internal-strength: 96%;
	}

	input:checked + span > span {
		left: calc(100% - var(--thumb-size) - var(--inset));
	}

	input:user-invalid + span,
	input[aria-invalid='true'] + span {
		--internal-border: var(--color-error, #bc2436);
	}

	input:focus-visible + span {
		outline: 2px solid var(--color-primary);
		outline-offset: 3px;
	}

	input:disabled {
		cursor: not-allowed;
	}

	input:disabled + span {
		opacity: 0.45;
	}

	[data-size='small'] {
		--track-width: 2.25rem;
		--track-height: 1.375rem;
		--thumb-size: 0.875rem;
	}

	[data-size='large'] {
		--track-width: 3.25rem;
		--track-height: 1.875rem;
		--thumb-size: 1.375rem;
	}

	@media (prefers-reduced-motion: reduce) {
		[data-switch] > [data-switch-track],
		[data-switch] > [data-switch-track] > span {
			transition: none;
		}
	}

	@media (forced-colors: active) {
		[data-switch] > [data-switch-track] {
			border-color: ButtonText;
			background: Canvas;
			box-shadow: none;
			-webkit-backdrop-filter: none;
			backdrop-filter: none;
		}
		[data-switch] > [data-switch-track] > span {
			background: ButtonText;
			color: Canvas;
			box-shadow: none;
		}
		input:checked + span {
			background: Highlight;
		}
		input:checked + span > span {
			background: HighlightText;
			color: Highlight;
		}
	}

	:focus-visible:not(input):not(textarea) {
		outline: 3px solid var(--color-primary);
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		* {
			transition: none;
			animation: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		*::before {
			transition: none;
			animation: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		*::after {
			transition: none;
			animation: none;
		}
	}
	@media (forced-colors: active) {
		:focus-visible:not(input):not(textarea) {
			outline-color: Highlight;
		}
	}
	[data-switch] > [data-switch-track] {
		box-shadow: inset 0 1px 0 #ffffff80;
	}
	:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		* {
			animation: none;
			transition: none;
		}
	}
</style>
