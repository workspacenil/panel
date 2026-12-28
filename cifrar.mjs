// Cifra datos.json para el panel de Nil. Uso: node cifrar.mjs datos.json publica.json datos.enc
// La clave publica (publica.json) no es secreta: sirve para cifrar, no para leer.
import { webcrypto as C } from 'node:crypto';
import fs from 'node:fs';

const [datosPath, pubPath, outPath] = process.argv.slice(2);
if (!datosPath || !pubPath || !outPath) { console.error('uso: node cifrar.mjs datos.json publica.json datos.enc'); process.exit(1); }

const pub = JSON.parse(fs.readFileSync(pubPath, 'utf8'));
const key = await C.subtle.importKey('jwk', pub.jwk, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
const data = fs.readFileSync(datosPath);
const aesKey = await C.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
const iv = C.getRandomValues(new Uint8Array(12));
const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, data);
const raw = await C.subtle.exportKey('raw', aesKey);
const keyWrap = await C.subtle.encrypt({ name: 'RSA-OAEP' }, key, raw);
const b64 = u => Buffer.from(u).toString('base64');
fs.writeFileSync(outPath, JSON.stringify({ v: 1, alg: 'RSA-OAEP-2048+AES-256-GCM', iv: b64(iv), key: b64(new Uint8Array(keyWrap)), ct: b64(new Uint8Array(ct)) }));
console.log('ok', outPath, fs.statSync(outPath).size, 'bytes');
