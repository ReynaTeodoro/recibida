# Página de la recibida

## Qué hay acá

- `index.html`: la página entera. Arriba de todo está `window.CONFIG` con los datos (nombre, fecha, lugares, eventos, claves).
- `gustos/`: **tu carpeta**. Poné acá las imágenes y gifs de las cosas que te gustan (jpg, png, gif, webp).
- `gustos.js`: arma la lista de esa carpeta (`gustos/lista.js`) para que la página la lea.
- `supabase.sql`: crea la base de datos donde se guardan los anotados, fotos y gifs del muro.
- `.github/workflows/pages.yml`: publica la página sola en GitHub Pages cada vez que subís cambios.

## Ver la página en tu compu

```
node servir.js
```

Abrí http://localhost:8080 y dejá esa ventana abierta. Cada vez que recargás la página, toma solas las imágenes nuevas de `gustos/`. Si no ves un cambio, recargá con Ctrl+Shift+R.

Si abrís `index.html` con doble clic en vez de usar `servir.js`, las imágenes nuevas no aparecen hasta que corras `node gustos.js`.

## Sumar tus gustos

1. Copiá imágenes, gifs o videos cortos a la carpeta `gustos/` (jpg, png, gif, webp, mp4).
2. Las **primeras 6** (en orden) arrancan en el collage de la portada. Cada un par de segundos una foto del collage sale girando y entra otra de la carpeta, así que van pasando todas. Las demás aparecen como stickers en los títulos y en los costados de la página. Para elegir el orden, ponele un número adelante: `01-moo-deng.webp`, `02-slowpoke.gif`...
3. **Subcarpetas** (por ejemplo `gustos/Raffer/`): sus archivos aparecen sueltos por la página, mezclados con los demás stickers. Sirven para ordenar, no arman una sección aparte.
   - **Excepción: `gustos/laugh/`**. Esa carpeta es para el chiste del muro: el formulario dice que mensaje, foto y gif son opcionales, pero si alguien se anota sin poner nada, aparecen en grande las imágenes de esa carpeta riéndose y apuntando, y suena el audio que haya ahí (mp3). No se muestran en ningún otro lado.
4. Algunas palabras en el nombre del archivo hacen que aparezca en un lugar especial:
   - `huh`: el gato aparece cuando alguien se equivoca en el formulario.
   - `bail`: los que bailan festejan cuando alguien se anota y bailan en el pie de la página.
   - `fiesta`: también bailan en el pie de la página.
   - `enojad`: aparece cuando alguien borra su respuesta.
   - `grito` (o si no, `moo`): aparece cuando el muro está vacío.
   - En cada evento de `CONFIG.eventos`, `gusto: "palabra"` pega en la tarjeta la imagen que tenga esa palabra (ahora: `kevin` → presentación de tesis, `peluqueria` → huevos y caravana, `piplup-bailando` → Malbec).
   - `kevin`: Kevin aparece **solo** en la tarjeta de la presentación de tesis, en ningún otro lado de la página.
5. Actualizá la lista:
   - Si hacés `git commit`, se actualiza sola.
   - Si no, corré `node gustos.js`.

Todas las imágenes aparecen también en las dos cintas que corren en el pie de la página. Al pasar el mouse por una imagen se agranda; en el celular se agranda al tocarla.

Para borrar una, borrá el archivo y repetí el paso 5.

Tratá de que cada gif pese menos de 2 MB, así la página carga rápido en el celular. Las fotos del celular conviene achicarlas antes, y así también se borran los datos de ubicación que guarda la cámara.

## Base de datos (para que todos vean el muro)

1. Creá una cuenta en https://supabase.com y un proyecto nuevo (plan Free).
2. **SQL Editor**: pegá todo `supabase.sql` y tocá **Run**. Si lo habías corrido antes, corrélo de nuevo: suma lo de los gifs sin borrar nada.
3. **Project Settings > API**: copiá la **Project URL** y la clave **anon public** en `CONFIG.supabaseUrl` y `CONFIG.supabaseKey`.

La clave anon es pública a propósito: la base solo deja leer la lista y anotarse con las funciones del SQL.

Sin esto la página funciona en **modo prueba**: cada persona ve solo lo que cargó en su navegador.

## GIFs en el muro (KLIPY)

1. Entrá a https://partner.klipy.com, creá una cuenta y en **API Keys** tocá **Create Key** (es gratis).
2. Copiá la clave en `CONFIG.klipyKey` (ya está puesta). Es pública a propósito: KLIPY la usa desde el navegador.

En el formulario aparecen dos pestañas: **Subir foto** o **Elegir GIF**. Sin clave de KLIPY, **Elegir GIF** muestra los gifs de tu carpeta `gustos/`; con la clave, busca en todo KLIPY. Elegir una saca la otra. Si ya habías corrido `supabase.sql` antes, corrélo de nuevo para que la base acepte los gifs de KLIPY.

## Ver el muro lleno (simulado)

Abrí la página con `?simular` al final de la dirección (por ejemplo `index.html?simular`). El muro se llena con 26 mensajes de prueba usando las imágenes de `gustos/`. No se guardan en ningún lado y solo los ve quien abra esa dirección.

## Publicarla en GitHub Pages

Una vez que el repo está en GitHub:

1. En el repo, **Settings > Pages > Source**: elegí **GitHub Actions**.
2. Cada `git push` la publica sola en `https://<tu-usuario>.github.io/<repo>/`.

Si clonás el repo en otra compu, corré una vez `git config core.hooksPath .githooks` para que el commit siga actualizando la lista de gustos.

## Moderar

Si alguien sube algo que no va: en Supabase, **Table Editor > invitados** (lo principal de cada uno) o **Table Editor > extras** (lo que sumaron aparte), borrá la fila. Las fotos quedan en **Storage > fotos**.

Cada invitado puede sumar hasta 10 cosas más al muro (mensajes, fotos o gifs) con **+ Sumar otra cosa al muro**, arriba del formulario, una vez que se anotó. Cada una se edita o se borra sola desde su post. Si alguien borra su respuesta, se borran también las cosas que sumó.

Cada invitado puede editar o borrar su propia respuesta: en su post del muro aparece **vos · editar**, que lo lleva al formulario con todo cargado. Para editar desde otro celular o compu, arriba del formulario está **Copiar mi link para editar**: ese link abre la página ya lista para editar lo suyo (por eso no hay que compartirlo).
