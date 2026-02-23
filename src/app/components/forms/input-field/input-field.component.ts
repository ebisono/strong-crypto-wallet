import { Component, Input } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'input-field',
    templateUrl: './input-field.component.html',
    styleUrl: './input-field.component.css',
    imports: [FormsModule, ReactiveFormsModule],
})
export class InputFieldComponent {
    @Input() label!: string;
    @Input() example: string = '';
    @Input() dataType: string = 'text';
    @Input() control: FormControl = new FormControl();
    @Input() mode: 'normal' | 'baseline' = 'normal';
    @Input() errorMessage: string = 'Este valor es requerido';
}
