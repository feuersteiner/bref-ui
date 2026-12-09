<script lang="ts">
	import { asset, resolve } from '$app/paths';
</script>

<footer>
	<div>
		<a href={resolve('')} aria-label="Bref documentation home" data-logo>
			<img src={asset('favicon.svg')} alt="" width="40" height="40" />
			<strong>
				bref <span data-slash>/</span>
				ui
			</strong>
		</a>
		<nav aria-label="Packages and community">
			{#each ['bref-ui', 'bref-ui-themes'] as name (name)}
				<a href="https://www.npmjs.com/package/{name}" data-package>
					<svg width="24" height="10" viewBox="0 0 18 7" fill="currentColor" aria-hidden="true">
						<path
							d="M0 0h18v6H9v1H5V6H0V0Zm1 1v4h2V2h1v3h1V1H1Zm5 0v5h2V5h2V1H6Zm2 1h1v2H8V2Zm3-1v4h2V2h1v3h1V2h1v3h1V1h-6Z"
						/>
					</svg>
					{name}
				</a>
			{/each}
			<a href="https://discord.gg/JpgQRTUsVS" data-discord>Join Discord ↗</a>
		</nav>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--docs-rule);
	}
	footer > div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		width: min(1128px, calc(100vw - 48px));
		margin-inline: auto;
		padding-block: 24px;
	}
	a {
		color: var(--color-foreground);
		text-decoration: none;
	}
	[data-logo] {
		display: inline-flex;
		align-items: center;
		gap: 12px;
	}
	strong {
		font: 700 1.5rem var(--font-display);
		white-space: nowrap;
	}
	[data-slash] {
		color: var(--color-primary);
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
		font-size: 0.875rem;
	}
	[data-package] {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 36px;
		padding-inline: 12px;
		border: 1px solid var(--docs-rule-strong);
		border-radius: 999px;
		background: var(--docs-surface);
	}
	svg {
		flex-shrink: 0;
		color: #cb3837;
	}
	[data-package]:hover {
		border-color: var(--color-primary);
	}
	[data-discord] {
		padding-block: 8px;
	}
	[data-discord]:hover {
		text-decoration: underline;
	}
	a:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 4px;
	}
	@supports (width: round(down, 100px, 24px)) {
		footer > div {
			width: min(1128px, round(down, calc(100vw - 48px), 24px));
		}
	}
</style>
