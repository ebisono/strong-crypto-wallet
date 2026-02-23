import { FormGroup } from '@angular/forms';
import { SimpleAccountDto } from './dtos/simple-account.dto';

export class SimpleAccountMapper {
    public static setToForm(form: FormGroup, account: SimpleAccountDto): void {
        form.patchValue({
            address: account.address,
            privateKey: account.privateKey,
        });
    }
}
