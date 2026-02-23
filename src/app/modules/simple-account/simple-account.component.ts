import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SimpleAccountService } from './simple-account.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ClipboardModule, Clipboard } from '@angular/cdk/clipboard';
import { SimpleAccountMapper } from './simple-account.mapper';
import { BasicButtonComponent } from '../../components/buttons/basic-button/basic-button.component';
import { IconButtonComponent } from '../../components/buttons/icon-button/icon-button.component';
import { InputFieldComponent } from '../../components/forms/input-field/input-field.component';

@Component({
    selector: 'simple-account',
    templateUrl: './simple-account.component.html',
    imports: [
        ReactiveFormsModule,
        ClipboardModule,
        BasicButtonComponent,
        IconButtonComponent,
        InputFieldComponent,
    ],
})
export class SimpleAccountComponent implements OnInit {
    mainForm!: FormGroup;
    addressControl: FormControl = new FormControl<string | null>(null);
    privateKeyControl: FormControl = new FormControl<string | null>(null);

    showPrivateKey: boolean = false;
    showLabelCopyPrivateKey: boolean = false;
    showLabelCopyAddress: boolean = false;

    constructor(
        private readonly router: Router,
        private readonly formBuilder: FormBuilder,
        private readonly simpleAccount: SimpleAccountService,
        private readonly clipboard: Clipboard,
        private readonly cdr: ChangeDetectorRef,
    ) {}

    ngOnInit(): void {
        this.buildForm();
    }

    private buildForm(): void {
        this.mainForm = this.formBuilder.group({
            address: this.addressControl,
            privateKey: this.privateKeyControl,
        });
    }

    clearForm(): void {
        this.addressControl.setValue(null);
        this.privateKeyControl.setValue(null);
    }

    goToBack(): void {
        this.router.navigate(['../']);
    }

    create(): void {
        const wallet = this.simpleAccount.create();
        SimpleAccountMapper.setToForm(this.mainForm, wallet);
    }

    setShowPrivateKey(): void {
        this.showPrivateKey = this.showPrivateKey ? false : true;
    }

    copyAddress(): void {
        const key = this.mainForm.controls['address'].value;
        if (!key) {
            this.clipboard.copy('');
            return;
        }
        this.clipboard.copy(key);
        this.showLabelCopyAddress = true;
        setTimeout(() => {
            this.showLabelCopyAddress = false;
            this.cdr.markForCheck();
        }, 3000);
    }

    copyPrivateKey(): void {
        const key = this.mainForm.controls['privateKey'].value;
        if (!key) {
            this.clipboard.copy('');
            return;
        }
        this.clipboard.copy(key);
        this.showLabelCopyPrivateKey = true;
        setTimeout(() => {
            this.showLabelCopyPrivateKey = false;
            this.cdr.markForCheck();
        }, 3000);
    }
}
