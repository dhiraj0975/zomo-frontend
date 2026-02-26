import * as crypto from 'crypto';

export const decrypt = (encrypted: string) => {
  const secretKeyCrypto: any = process.env.NEXT_PUBLIC_SECRET_KEY_CRYPTO;
  const encryptionMethod: any = process.env.NEXT_PUBLIC_ENCRYPTION_METHOD;
  const secretKey: any = secretKeyCrypto.slice(0, 32);
  const iv: any = secretKeyCrypto.slice(0, 16);
  const decipher = crypto.createDecipheriv(encryptionMethod, secretKey, iv);
  let decrypted = decipher.update(encrypted, 'base64', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};
