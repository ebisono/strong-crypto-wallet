import { Injectable } from '@angular/core';
import { HDNodeWallet, Wallet, wordlists } from 'ethers';
import { PhraseParseValidation } from './helpers/phrase.parser.validation';
import { HdAccountDto } from './dtos/hd-account.dto';

@Injectable({ providedIn: 'root' })
export class HdAccountService {
    /**
     * Genera una frase mnemónica BIP-39 (12 palabras por defecto en ethers)
     */
    public createSeedPhrase(): string {
        const wallet = Wallet.createRandom();
        const phrase = wallet.mnemonic?.phrase;

        if (!phrase) {
            throw new Error('No fue posible generar una frase mnemónica.');
        }

        return PhraseParseValidation.normalizeMnemonic(phrase);
    }

    /**
     * Crear una cuenta HD a partir de una frase semilla y un indice,
     * usando la ruta BIP-44.
     *
     * Ruta por defecto: m/44'/60'/{account}/{change}/{index}
     */
    public createAccount(
        phrase: string,
        index: number,
        account: number = 0,
        change: number = 0,
    ): HdAccountDto {
        const canonical = PhraseParseValidation.normalizeMnemonic(phrase);

        if (!canonical) {
            throw new Error('La frase mnemónica no puede estar vacía.');
        }

        PhraseParseValidation.assertValidWordCount(canonical);
        PhraseParseValidation.assertWordsInWordlist(canonical);

        const root = HDNodeWallet.fromPhrase(canonical, undefined, 'm', wordlists['en']);
        const path = `m/44'/60'/${account}'/${change}'/${index}`;
        const node = root.derivePath(path);

        return new HdAccountDto({
            index,
            path,
            address: node.address,
            privateKey: node.privateKey,
        });
    }
}
