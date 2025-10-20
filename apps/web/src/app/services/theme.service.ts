import { DOCUMENT } from '@angular/common';
import { Injectable, signal, effect, inject, Renderer2, RendererFactory2 } from '@angular/core';

type Theme = 'light' | 'dark';

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    private document = inject(DOCUMENT);
    private renderer: Renderer2;
    private rendererFactory = inject(RendererFactory2);

    public theme = signal<Theme>('light');

    constructor() {
        this.renderer = this.rendererFactory.createRenderer(null, null);
        this.initializeTheme();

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

    private initializeTheme(): void {
        const storedTheme = localStorage.getItem('theme') as Theme | null;
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.theme.set(storedTheme || (systemPrefersDark ? 'dark' : 'light'));
    }

    public toggleTheme(): void {
        this.theme.update((current) => (current === 'light' ? 'dark' : 'light'));
    }
}
