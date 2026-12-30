# Tochito 5 contra 5

Juego de flag fútbol para celular que se abre en el navegador, sin instalar nada. Se juega contra la computadora o en línea contra un amigo.

## Cómo jugar

- **Lanza:** toca a un receptor. El anillo amarillo indica que está libre.
- **Corre:** arrastra el dedo. Usa Giro para esquivar y Acelerar para un impulso corto.
- **Corre con el QB:** arrastra hasta cruzar la línea. A 5 yardas de la mitad o de la anotación no se permite correr.
- **Pitch:** con el balón en carrera, pásalo a un compañero que venga detrás. Si se cae, la jugada termina ahí.
- **Cambia jugadores:** antes de la jugada, toca a cualquiera de los tuyos en la cancha, en ataque o defensa, y elige a quien quieras de tu plantel.
- **Defiende:** elige entre 10 coberturas, arrastra a tu jugador marcado y usa Bandera para jalar.
- **Bloquea:** toca Bloquear justo cuando llegue el balón. Si te adelantas, puedes golpear al rival: 10 yardas y primera oportunidad.
- **Intercepta:** la jugada sigue viva y puedes regresarla hasta anotar.
- **Mixto:** la anotación de una jugadora vale 7 en lugar de 6.

## Torneos

Eliminación directa de 4 u 8 equipos, sin empates. Contra la computadora, el avance se guarda en el teléfono. En línea, quien crea el torneo comparte un código de 4 números y debe dejar su página abierta hasta la final; la computadora ocupa los lugares libres.

## Crear tu equipo

En el menú, toca **Crear equipo**: eliges nombre, siglas, colores, escudo, diseño del jersey y cinco jugadores. Se guarda en ese teléfono y tu rival en línea lo ve.

## Publicarlo con GitHub Pages

1. En el repositorio, abre **Settings > Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. Elige la rama `main`, la carpeta `/ (root)` y guarda.

## Jugar en línea

**Arenas:** toca **Jugar en línea** y **Buscar rival**. Juegas contra quien esté buscando en ese momento. Ganar da 30 trofeos; perder o salirte quita 20. Con trofeos subes por cinco sedes. Se guardan en cada teléfono.

**Contra un amigo:**

1. Toca **Jugar en línea** y luego **Crear partida con código**.
2. Mándale a tu amigo el código o la invitación.
3. Tu amigo escribe el código y toca **Entrar**.

Los dos teléfonos se conectan directo entre sí (WebRTC). El servicio público gratuito de PeerJS solo los presenta. Algunas redes, sobre todo de empresas o escuelas, pueden bloquear la conexión. Si quien creó la partida cierra la página, el partido se pierde.

## Archivos

- `index.html`: el juego.
- `net.js`: la conexión entre los dos jugadores.
- `peerjs.min.js`: PeerJS 1.5.4, con licencia MIT (http://peerjs.com).
