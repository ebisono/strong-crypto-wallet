import { Component, Input } from '@angular/core';

@Component({
    selector: 'child-account',
    templateUrl: './child-account.component.html',
    styleUrl: './child-account.component.css',
})
export class ChildAccountComponent {
    @Input() index: number | null = null;
    @Input() path: string | null = null;
    @Input() address: string | null = null;
    @Input() privateKey: string | null = null;
}
