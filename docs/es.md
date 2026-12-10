# Open WebUI

Usa los modelos y pipelines de tu servidor Open WebUI existente como IA de Gladys Assistant.

## Requisitos

- Un servidor Open WebUI accesible desde Gladys en tu red local (por ejemplo `http://172.30.0.1:3000` si está en la misma máquina que Gladys).
- Una clave de API: en Open WebUI, **Ajustes → Cuenta → Claves de API**.
- Gladys 5.3.0 o posterior.

## Instalación

1. En Gladys, abre **Integraciones** y luego la tienda de integraciones externas.
2. Busca **Open WebUI** y haz clic en **Instalar**.
3. Espera a que arranque el contenedor.

## Configuración

Abre la pestaña **Configuración**:

- **Dirección de Open WebUI**: la URL de tu servidor.
- **Clave de API**: la clave creada en Open WebUI.
- **Modelo**: el id del modelo o pipeline que responde al chat.
- **Modelo rápido** (opcional): un modelo más pequeño para el enrutador de intenciones, previo a cada mensaje.
- **Tiempo límite**: espera máxima de una respuesta (115 s como máximo).

El botón **Probar la conexión** lista los modelos y pipelines de tu servidor. Después, selecciona Open WebUI como proveedor de IA en los ajustes de IA de Gladys.

## Uso

Una vez seleccionado, cada petición de IA de Gladys (chat, detección de intención, acciones de IA en escenas, resumen semanal) pasa por tu Open WebUI. Gladys no ofrece disparadores, acciones de escena ni widgets a los proveedores de IA, por lo que aquí no hay.

**Privacidad**: Open WebUI ve cada mensaje del chat, los esquemas de herramientas y los estados de dispositivos adjuntos, y sus respuestas controlan los dispositivos. Mantenlo en tu propia red. No hay reserva silenciosa: si el servidor cae, Gladys lo dice.

## Ayuda

¿Una pregunta o un problema? Pregunta en el [foro de la comunidad de Gladys](https://community.gladysassistant.com) o abre una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-open-webui/issues).
