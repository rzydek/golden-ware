import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'gw-card',
    standalone: true,
    templateUrl: './card.html',
    styleUrl: './card.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {}
