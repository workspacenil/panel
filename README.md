# panel

Panel personal, página estática. En el repositorio solo hay código y datos cifrados.

- `index.html` — la aplicación (se abre con contraseña).
- `llave.enc` — clave privada envuelta con la contraseña (PBKDF2-SHA256, 310.000 iteraciones + AES-256-GCM).
- `datos.enc` — datos cifrados: AES-256-GCM con una clave aleatoria, envuelta con RSA-OAEP-2048 (`publica.json`).
- `publica.json` — clave pública. Sirve para cifrar `datos.enc`; no permite leerlo.
- `cifrar.mjs` — `node cifrar.mjs datos.json publica.json datos.enc`.

Nada en el historial del repositorio está en claro.
