import { Injectable } from '@angular/core';
import { Wallet } from 'ethers';
import { SimpleAccountDto } from './dtos/simple-account.dto';

@Injectable({ providedIn: 'root' })
export class SimpleAccountService {
    /**
     * Crear una cuenta nueva simple
     */
    public create(): SimpleAccountDto {
        const wallet = Wallet.createRandom();
        return new SimpleAccountDto({
            address: wallet.address,
            privateKey: wallet.privateKey,
        });
    }

    /**
     * Obtener la cartera desde una clave privada
     */
    public getAddressFromPrivateKey(privateKey: string): string {
        const normalize = privateKey.trim().startsWith('0x')
            ? privateKey.trim()
            : '0x' + privateKey.trim();
        const wallet = new Wallet(normalize);
        return wallet.address;
    }
}
