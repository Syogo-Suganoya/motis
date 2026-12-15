<script lang="ts">
	import { Settings } from '@lucide/svelte';
	import { browser } from '$app/environment';
	import { buttonVariants } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import * as Select from '$lib/components/ui/select';
	import { language, t } from '$lib/i18n/translation';

	// Theme and language are read from the URL (`?dark` / `?light`, `?language=`)
	// when the page is loaded. Changing them updates the URL (keeping all other
	// parameters) and reloads the page.
	const params = new URLSearchParams(browser ? window.location.search : '');
	const currentTheme = params.has('dark') ? 'dark' : params.has('light') ? 'light' : 'system';

	const themeOptions = [
		{ value: 'system', label: t.themeSystem },
		{ value: 'light', label: t.themeLight },
		{ value: 'dark', label: t.themeDark }
	];

	// Names in their own language, so they can be found regardless of the current one.
	const languageOptions = [
		{ value: 'bg', label: 'Български' },
		{ value: 'cs', label: 'Čeština' },
		{ value: 'de', label: 'Deutsch' },
		{ value: 'en', label: 'English' },
		{ value: 'fr', label: 'Français' },
		{ value: 'pl', label: 'Polski' }
	];

	let theme = $state(currentTheme);
	let lang = $state(language.slice(0, 2));

	const reloadWith = (update: (p: URLSearchParams) => void) => {
		const p = new URLSearchParams(window.location.search);
		update(p);
		window.location.search = p.toString();
	};

	const setTheme = (value: string) => {
		if (value === currentTheme) {
			return;
		}
		reloadWith((p) => {
			p.delete('dark');
			p.delete('light');
			if (value !== 'system') {
				p.set(value, '');
			}
		});
	};

	const setLanguage = (value: string) => {
		if (value === language.slice(0, 2)) {
			return;
		}
		reloadWith((p) => p.set('language', value));
	};
</script>

<Dialog.Root>
	<Dialog.Trigger
		class={buttonVariants({ size: 'icon' })}
		title={t.settings}
		aria-label={t.settings}
	>
		<Settings class="w-5 h-5" />
	</Dialog.Trigger>
	<Dialog.Content class="max-w-sm">
		<Dialog.Header>
			<Dialog.Title>{t.settings}</Dialog.Title>
		</Dialog.Header>
		<div class="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3">
			<span class="text-sm">{t.theme}</span>
			<Select.Root type="single" bind:value={theme} items={themeOptions} onValueChange={setTheme}>
				<Select.Trigger aria-label={t.theme}>
					{themeOptions.find((o) => o.value === theme)?.label}
				</Select.Trigger>
				<Select.Content>
					{#each themeOptions as option (option.value)}
						<Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
					{/each}
				</Select.Content>
			</Select.Root>

			<span class="text-sm">{t.language}</span>
			<Select.Root
				type="single"
				bind:value={lang}
				items={languageOptions}
				onValueChange={setLanguage}
			>
				<Select.Trigger aria-label={t.language}>
					{languageOptions.find((o) => o.value === lang)?.label ?? lang}
				</Select.Trigger>
				<Select.Content>
					{#each languageOptions as option (option.value)}
						<Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
					{/each}
				</Select.Content>
			</Select.Root>
		</div>
	</Dialog.Content>
</Dialog.Root>
