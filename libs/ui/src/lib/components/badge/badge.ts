import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'gw-badge',
    templateUrl: './badge.html',
    styleUrl: './badge.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {}
