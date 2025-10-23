import { DOCUMENT, isPlatformBrowser } from '@angular/common'; // <-- Import isPlatformBrowser
import { Injectable, signal, effect, inject, Renderer2, RendererFactory2, PLATFORM_ID } from '@angular/core'; // <-- Import PLATFORM_ID

type Theme = 'light' | 'dark';

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private document = inject(DOCUMENT);
    private renderer: Renderer2;
    private rendererFactory = inject(RendererFactory2);
    private platformId = inject(PLATFORM_ID);
    private isBrowser = isPlatformBrowser(this.platformId);

    public theme = signal<Theme>('dark');

    constructor() {
        this.renderer = this.rendererFactory.createRenderer(null, null);

        if (this.isBrowser) {
            this.initializeThemeFromBrowser();

            effect(() => {
                const currentTheme = this.theme();
                if (currentTheme === 'dark') {
                    this.renderer.addClass(this.document.body, 'dark');
                } else {
                    this.renderer.removeClass(this.document.body, 'dark');
                }
                localStorage.setItem('theme', currentTheme);
            });
        }
    }

    private initializeThemeFromBrowser(): void {
        const storedTheme = localStorage.getItem('theme') as Theme | null;
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.theme.set(storedTheme || (systemPrefersDark ? 'dark' : 'light'));
    }

    public setTheme(theme: Theme): void {
        this.theme.set(theme);
    }

    public toggleTheme(): void {
        this.theme.update((current) => (current === 'light' ? 'dark' : 'light'));
    }
}
