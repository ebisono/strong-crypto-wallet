export class HdAccountDto {
    /**
     * Índice i en la ruta m/44'/60'/0'/0/i
     */
    index!: number;

    /**
     * Ruta completa usada para derivar (BIP-44)
     */
    path!: string;

    /**
     * Dirección Ethereum (checksum EIP-55)
     */
    address!: string;

    /**
     * Clave privada derivada en hex (0x...)
     */
    privateKey!: string;

    constructor(dto?: Partial<HdAccountDto>) {
        Object.assign(this, dto);
    }
}
