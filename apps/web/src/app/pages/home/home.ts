import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@golden-ware/ui';
import { ButtonComponent } from '@golden-ware/ui';
import { IconComponent } from '@golden-ware/ui';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, CardComponent, ButtonComponent, IconComponent],
    templateUrl: './home.html',
    styleUrl: './home.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
