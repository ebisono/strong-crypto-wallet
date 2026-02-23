import { NgClass } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';

@Component({
    selector: 'basic-button',
    templateUrl: './basic-button.component.html',
    imports: [NgClass],
})
export class BasicButtonComponent {
    @Input() type: 'normal' | 'outline' = 'normal';
    @Input() width: string = 'w-full';

    @HostBinding('class')
    hostClasses = '';
}
