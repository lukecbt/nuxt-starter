// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	app: {
		head: {
			title: 'Nuxt Starter',
			htmlAttrs: {
				lang: 'en-GB'
			},
			link: []
		},
	},
	runtimeConfig: {
		TEST: '',
		public: {
			TEST: ''
		}
	},
	imports: {
		dirs: [
			'../types'
		]
	},
	sourcemap: {
		server: true,
		client: true,
	},
	modules: ['@nuxtjs/i18n', '@nuxt/eslint', '@nuxtjs/tailwindcss'],
	vue: {},
	vite: {
		build: {
			minify: true,
			cssMinify: true,
		},
	},
	nitro: {
		compressPublicAssets: true
	},
	i18n: {
		defaultLocale: 'en',
		locales: [
			{ code: 'en', name: 'English', file: 'en.json' }
		],
		strategy: 'no_prefix',
		detectBrowserLanguage: {
			useCookie: true,
			cookieKey: 'i18n_redirected',
			redirectOn: 'root'
		}
	},
	eslint: {
		config: {
			stylistic: true
		}
	}
})