# Tochito 5 contra 5

Juego de flag fútbol para celular que se abre en el navegador, sin instalar nada. Se juega contra la computadora o en línea contra un amigo.

## Cómo jugar

- **Lanza:** toca a un receptor. El anillo amarillo indica que está libre.
- **Corre:** arrastra el dedo. Usa Giro para esquivar y Acelerar para un impulso corto.
- **Cambia jugadores:** antes de la jugada, toca a quien tenga flechas junto a su nombre.
- **Defiende:** elige entre 10 coberturas, arrastra a tu jugador marcado y usa Bandera para jalar.
- **Bloquea:** toca Bloquear justo cuando llegue el balón. Si te adelantas, puedes golpear al rival: 10 yardas y primera oportunidad.
- **Intercepta:** la jugada sigue viva y puedes regresarla hasta anotar.
- **Mixto:** la anotación de una jugadora vale 7 en lugar de 6.

## Publicarlo con GitHub Pages

1. En el repositorio, abre **Settings > Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. Elige la rama `main`, la carpeta `/ (root)` y guarda.

## Jugar en línea

1. Toca **Jugar en línea con un amigo** y luego **Crear partida**.
2. Mándale a tu amigo el código o la invitación.
3. Tu amigo escribe el código y toca **Entrar**.

Los dos teléfonos se conectan directo entre sí (WebRTC). El servicio público gratuito de PeerJS solo los presenta. Algunas redes, sobre todo de empresas o escuelas, pueden bloquear la conexión. Si quien creó la partida cierra la página, el partido se pierde.

## Archivos

- `index.html`: el juego.
- `net.js`: la conexión entre los dos jugadores.
- `peerjs.min.js`: PeerJS 1.5.4, con licencia MIT (http://peerjs.com).
