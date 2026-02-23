export class SimpleAccountDto {
    address!: string;
    privateKey!: string;

    constructor(dto?: Partial<SimpleAccountDto>) {
        Object.assign(this, dto);
    }
}
