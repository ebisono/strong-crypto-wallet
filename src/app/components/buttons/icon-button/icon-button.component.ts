import { NgClass } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';

@Component({
    selector: 'icon-button',
    templateUrl: './icon-button.component.html',
    imports: [NgClass],
})
export class IconButtonComponent {
    @Input() icon: string | null = null;
    @Input() type: 'normal' | 'outline' = 'normal';
    @Input() width: string = '';

    @HostBinding('class')
    hostClasses = '';
}
