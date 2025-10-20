import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { ThemeService } from './services/theme.service';

@Component({
    imports: [NxWelcome, RouterModule],
    selector: 'app-root',
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    private themeService = inject(ThemeService);
    protected title = 'web';
}
