import { wordlists } from 'ethers';

export class PhraseParseValidation {
    /**
     * Conjunto de conteo de palabras válida según BIP-39
     */
    private static VALID_WORD_COUNTS = new Set([12, 15, 18, 21, 24]);

    /**
     * Normaliza la mnemónica a una forma canónica
     * - NFKD para separar diacríticos (estándar BIP-39)
     * - minúsculas
     * - colapsar espacios (tabs, saltos de línea) a un solo espacio
     * - trim de extremos
     */
    public static normalizeMnemonic(phrase: string): string {
        return phrase.normalize('NFKD').toLowerCase().trim().replace(/\s+/gu, ' ');
    }

    /**
     * Valida que la mnemónica tenga un conteo de palabra soportado
     */
    public static assertValidWordCount(phrase: string): boolean {
        const words = phrase.split(' ').filter(Boolean);

        if (!PhraseParseValidation.VALID_WORD_COUNTS.has(words.length)) {
            throw new Error(
                `La frase mnemónica debe tener 12,15,18,21 o 24 palabras. Se detectaron ${words.length}`,
            );
        }

        return true;
    }

    /**
     * Verifica que todas las palabras existan en el diccionario BIP-39 en inglés
     */
    public static assertWordsInWordlist(phrase: string): boolean {
        const wl = wordlists['en'];
        const words = phrase.split(' ').filter(Boolean);

        for (const w of words) {
            if (wl.getWordIndex(w) < 0) {
                throw new Error(`La palabra "${w}" no pertenece al wordlist en inglés (BIP-39)`);
            }
        }

        return true;
    }
}
