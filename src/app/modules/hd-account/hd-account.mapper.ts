import { FormGroup } from '@angular/forms';

export class HdAccountMapper {
    public static setPhraseForm(form: FormGroup, phrase: string): void {
        form.patchValue({
            seedPhrase: phrase,
        });
    }
}
