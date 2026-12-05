# Página de la recibida

## Qué hay acá

- `index.html`: la página entera. Arriba de todo está `window.CONFIG` con los datos (nombre, fecha, lugares, eventos, claves).
- `gustos/`: **tu carpeta**. Poné acá las imágenes y gifs de las cosas que te gustan (jpg, png, gif, webp).
- `gustos.js`: arma la lista de esa carpeta (`gustos/lista.js`) para que la página la lea.
- `supabase.sql`: crea la base de datos donde se guardan los anotados, fotos y gifs del muro.
- `.github/workflows/pages.yml`: publica la página sola en GitHub Pages cada vez que subís cambios.

## Sumar tus gustos

1. Copiá imágenes o gifs a la carpeta `gustos/`.
2. Las **primeras 6** (en orden alfabético) van al collage de arriba, con el nombre del archivo como cartelito. Las demás aparecen como stickers en los títulos y en los costados de la página. Para elegir el orden, ponele un número adelante: `01-moo-deng.jpg`, `02-gato-huh.gif`... El número no se muestra.
3. Si un archivo tiene "huh" en el nombre, el gato aparece cuando alguien se equivoca en el formulario. Si tiene "moo", Moo Deng aparece cuando el muro está vacío.
4. Actualizá la lista:
   - Si hacés `git commit`, se actualiza sola.
   - Si no, corré `node gustos.js`.

Para borrar una, borrá el archivo y repetí el paso 4.

## Base de datos (para que todos vean el muro)

1. Creá una cuenta en https://supabase.com y un proyecto nuevo (plan Free).
2. **SQL Editor**: pegá todo `supabase.sql` y tocá **Run**. Si lo habías corrido antes, corrélo de nuevo: suma lo de los gifs sin borrar nada.
3. **Project Settings > API**: copiá la **Project URL** y la clave **anon public** en `CONFIG.supabaseUrl` y `CONFIG.supabaseKey`.

La clave anon es pública a propósito: la base solo deja leer la lista y anotarse con las funciones del SQL.

Sin esto la página funciona en **modo prueba**: cada persona ve solo lo que cargó en su navegador.

## GIFs en el muro (GIPHY)

1. Entrá a https://developers.giphy.com, creá una cuenta y una app de tipo **API** (gratis).
2. Copiá la **API Key** en `CONFIG.giphyKey`.

Aparece un buscador de gifs en el formulario. Se filtran los gifs para mayores (rating pg-13). La clave gratis de prueba tiene un límite de búsquedas por hora: para una fiesta alcanza.

## Publicarla en GitHub Pages

Una vez que el repo está en GitHub:

1. En el repo, **Settings > Pages > Source**: elegí **GitHub Actions**.
2. Cada `git push` la publica sola en `https://<tu-usuario>.github.io/<repo>/`.

Si clonás el repo en otra compu, corré una vez `git config core.hooksPath .githooks` para que el commit siga actualizando la lista de gustos.

## Moderar

Si alguien sube algo que no va: en Supabase, **Table Editor > invitados**, borrá la fila. Las fotos quedan en **Storage > fotos**.

Cada invitado puede editar o borrar su propia respuesta desde el mismo celular o compu donde se anotó.

## Créditos de las fotos de ejemplo

Moo Deng: MGR Online, CC BY 3.0. Minecraft: Xbox México, CC BY 3.0. Ambas vía Wikimedia Commons (los créditos están al pie de la página). Si las borrás, borrá también esa línea del pie en `index.html`.
