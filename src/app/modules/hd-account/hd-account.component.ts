import { Component, OnInit } from '@angular/core';
import { ChildAccountComponent } from './child-account/child-account.component';
import { HdAccountService } from './hd-account.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HdAccountMapper } from './hd-account.mapper';
import { HdAccountDto } from './dtos/hd-account.dto';

@Component({
    selector: 'hd-account',
    templateUrl: './hd-account.component.html',
    styleUrl: './hd-account.component.css',
    imports: [ChildAccountComponent, ReactiveFormsModule],
})
export class HdAccountComponent implements OnInit {
    mainForm!: FormGroup;
    accounts: HdAccountDto[] = [];

    constructor(
        private readonly formBuilder: FormBuilder,
        private readonly hdAccount: HdAccountService,
    ) {}

    ngOnInit(): void {
        this.formBuild();
    }

    formBuild(): void {
        this.mainForm = this.formBuilder.group({
            seedPhrase: [],
        });
    }

    public createPhrase(): void {
        const phrase = this.hdAccount.createSeedPhrase();
        HdAccountMapper.setPhraseForm(this.mainForm, phrase);
    }

    public addAccount(): void {
        try {
            const phrase = this.mainForm.controls['seedPhrase'].value;
            if (!phrase) {
                alert(
                    'Se requiere una frase semilla para poder generar la cuenta derivada de la misma',
                );
                return;
            }

            const index = this.accounts.length;
            const account = this.hdAccount.createAccount(phrase, index);
            this.accounts.push(account);
        } catch (exception: any) {
            alert(
                `No fue posible derivar la cuenta #${this.accounts.length + 1}.\n` +
                    `Verifica que la frase mnemónica tenga 12, 15, 18, 21 o 24 palabras y use el wordlist en inglés.\n` +
                    (exception?.message ? `Detalle: ${exception.message}` : ''),
            );
        }
    }
}
