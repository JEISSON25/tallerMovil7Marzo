# Punto 1. Práctico: inicialización de proyecto React Native con Expo (Valor: 4 puntos)

• Crea un proyecto base con Expo para una aplicación llamada MiAppMovil.
• Explica cuál comando utilizaste para crear el proyecto y qué estructura principal se genera al inicio.

### Respuesta

<pre><code>bunx create-expo-app@latest solucion --template blank-typescript</code></pre>

La estructura generada es esta:
  ```.
  ├── .gitignore
  ├── app.json
  ├── App.tsx
  ├── index.ts
  ├── package.json
  ├── tsconfig.json
  └── assets/
      └── (imágenes y recursos: iconos, logos, etc.)
  ```
• Indica en qué archivo se configuran datos generales de la app y menciona al menos tres propiedades
importantes que allí pueden modificarse.

### Respuesta
El archivo donde se configuran datos generales de la app es el `app.json`. Tres propiedades importantes que pueden modificarse allí son:
1. `name`: Define el nombre de la aplicación que se mostrará en el dispositivo.
2. `slug`: Es un identificador único para la aplicación, utilizado en la publicación y distribución.
3. `version`: Especifica la versión de la aplicación, lo que es útil para el control de versiones y actualizaciones.

# Punto 2. Práctico: integración de Firebase con autenticación por correo y contraseña (Valor: 4 puntos)

• Dentro de un proyecto React Native o React básico, configura Firebase para autenticación/registro con
correo electrónico y contraseña.

• Describe los pasos para crear el proyecto en Firebase Console, registrar la app y activar el proveedor
Email/Password.
### Respuesta
1. Crear un proyecto en Firebase Console:
   - Accede a [Firebase Console](https://console.firebase.google.com/).
   - Haz clic en "Agregar proyecto" y sigue las instrucciones para crear un nuevo proyecto.
   - Asigna un nombre al proyecto y selecciona tu país o región.
2. Registrar la app:
   - Dentro del proyecto creado, haz clic en el ícono de Android o iOS para registrar tu aplicación.
   - Ingresa el nombre del paquete de tu aplicación (por ejemplo, com.miappmovil) y sigue las instrucciones para completar el registro.
3. Activar el proveedor Email/Password:
   - En el panel de Firebase Console, navega a "Authentication" y luego a la pestaña "Método de inicio de sesión".
   - Activa el proveedor "Correo electrónico/Contraseña" y guarda los cambios.
4. En tu proyecto React Native, instala Firebase y configura la autenticación:
   - Instala Firebase con el comando: <pre><code>`bun install firebase`</code></pre>
   - Crea un archivo `firebaseConfig.js` para inicializar Firebase y configurar la autenticación. Importa los módulos necesarios como `initializeApp` y `getAuth` de Firebase.

• Explica qué archivo usarías para inicializar Firebase y muestra qué módulos importarías para dejar lista la
autenticación.

### Respuesta
El archivo que usaría para inicializar Firebase es `firebaseConfig.js`. En este archivo, importaría los siguientes módulos de Firebase:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';


const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth };
```

# Punto 3. Teórico: documentación del archivo app.json

• Explica con tus palabras para qué sirve el archivo app.json dentro de un proyecto creado con Expo.

### Respuesta
El archivo `app.json` es un archivo de configuración central en un proyecto creado con Expo. Sirve para definir y documentar las propiedades generales de la aplicación, como su nombre, versión, íconos, pantallas de inicio, permisos necesarios y otras configuraciones relacionadas con la aplicación. Este archivo es esencial para la construcción y despliegue de la aplicación, ya que Expo lo utiliza para generar los archivos necesarios para cada plataforma (Android e iOS) y para configurar el comportamiento de la aplicación en tiempo de ejecución.
• Menciona mínimo cuatro propiedades comunes que pueden documentarse allí y cuál es el efecto de
cada una en la aplicación.
### Respuesta
1. `name`: Define el nombre de la aplicación que se mostrará en el dispositivo.
2. `slug`: Es un identificador único para la aplicación, utilizado en la publicación y distribución.
3. `version`: Especifica la versión de la aplicación, lo que es útil para el control de versiones y actualizaciones.
4. `icon`: Permite definir el ícono de la aplicación que se mostrará en el dispositivo, lo que mejora la apariencia y la identificación de la app por parte de los usuarios.
5. `splash`: Configura la pantalla de inicio que se muestra mientras la aplicación se carga, lo que mejora la experiencia del usuario durante el arranque de la aplicación.
6. `permissions`: Especifica los permisos que la aplicación necesita para funcionar correctamente, lo que es crucial para garantizar que la aplicación tenga acceso a los recursos necesarios en el dispositivo, como la cámara, el almacenamiento, etc.
7. `plugins`: Permite agregar plugins de Expo para extender las funcionalidades de la aplicación, lo que facilita la integración de características adicionales sin necesidad de configurar manualmente cada una.

• Aclara qué tipo de cambios impactan la apariencia de la app y cuáles afectan metadatos o configuración 
general. 
### Respuesta
Los cambios que impactan la apariencia de la app incluyen modificaciones en las propiedades como `icon`, `splash`, y cualquier configuración relacionada con el diseño visual de la aplicación. Estos cambios afectan cómo se ve la aplicación en el dispositivo.
 
 
# Punto 4. Teórico: pantallas en React Native 
 
• Define qué es una pantalla dentro de una aplicación mobile hecha en React Native. 
### Respuesta
Es un componente que representa una vista o sección específica de la aplicación. Cada pantalla puede contener diferentes elementos de interfaz de usuario, como botones, formularios, imágenes, etc., y se utiliza para organizar el contenido y la navegación dentro de la aplicación. Las pantallas permiten a los usuarios interactuar con diferentes funcionalidades y flujos de la aplicación de manera estructurada.
• Explica cómo se organiza normalmente una pantalla y qué diferencia existe entre componentes reutilizables y pantallas completas.

### Respuesta
Una pantalla en React Native se organiza generalmente como un componente funcional o de clase que retorna una estructura de JSX. Dentro de esta estructura, se pueden incluir otros componentes, tanto reutilizables como específicos de la pantalla. La diferencia entre componentes reutilizables y pantallas completas radica en su propósito: los componentes reutilizables son piezas de UI que pueden ser utilizadas en múltiples pantallas (como botones, tarjetas, etc.), mientras que las pantallas completas representan vistas completas que contienen una combinación de varios componentes para formar una sección específica de la aplicación (como la pantalla de inicio de sesión, el perfil del usuario, etc.).
• Menciona un ejemplo de estructura básica para una pantalla de inicio de sesión. 

### Respuesta
```javascript
import React from 'react';
import { useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet }
  from 'react-native';
const LoginScreen = () => {
  const [login, setLogin] = useState({
    email: '',
    password: ''
  });

  const handleChange = (name, value) => {
    setLogin({
      ...login,
      [name]: value
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput style={styles.input} placeholder="Correo Electrónico" value={login.email} onChangeText={(value) => handleChange('email', value)} />
      <TextInput style={styles.input} placeholder="Contraseña" value={login.password} onChangeText={(value) => handleChange('password', value)} secureTextEntry />
      <Button title="Ingresar" onPress={() => {}} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
});
export default LoginScreen;
```
 
Punto 5. Teórico con cascarilla: Stack Navigator 
 
• Explica qué es Stack Navigator y para qué se utiliza en una app con React Native. 
### Respuesta
Stack Navigator es una herramienta de navegación en React Native que permite gestionar la navegación entre diferentes pantallas de una aplicación. Se utiliza para crear una pila de pantallas, donde cada nueva pantalla se apila sobre la anterior. Esto facilita la navegación hacia adelante y hacia atrás entre las pantallas, proporcionando una experiencia de usuario fluida y coherente.
• Un estudiante afirma: “Si uso Stack Navigator, ya no necesito definir pantallas porque el navegador las 
crea automáticamente”. ¿La afirmación es correcta o incorrecta? Justifica.
### Respuesta
La afirmación es incorrecta. Stack Navigator no crea automáticamente las pantallas; el desarrollador debe definir explícitamente cada pantalla que se desea incluir en la pila de navegación. Esto se hace utilizando el componente `Stack.Screen` dentro del `Stack.Navigator`, donde se especifica el nombre de la pantalla y el componente que representa esa pantalla. Sin esta definición, Stack Navigator no sabrá qué pantallas gestionar ni cómo navegar entre ellas.
• Describe además qué ocurre cuando una pantalla se apila sobre otra y cómo funciona la navegación 
hacia atrás.
### Respuesta
Cuando una pantalla se apila sobre otra en Stack Navigator, la nueva pantalla se muestra al usuario, mientras que la pantalla anterior queda en segundo plano. La navegación hacia atrás funciona de manera que el usuario puede regresar a la pantalla anterior simplemente utilizando el botón de retroceso del dispositivo o mediante una acción programada (como un botón "Volver" dentro de la interfaz). Al navegar hacia atrás, la pantalla superior se desapila y se muestra nuevamente la pantalla anterior, manteniendo el estado de esa pantalla intacto. Esto permite una experiencia de navegación intuitiva y consistente para el usuario.
 
 
Punto 6. Teórico: Expo y su utilidad 
 
• Explica qué es Expo con tus propias palabras y por qué suele utilizarse al comenzar proyectos con React 
Native.

### Respuesta
Expo es una plataforma y conjunto de herramientas que facilita el desarrollo de aplicaciones móviles con React Native. Proporciona una serie de servicios y funcionalidades preconfiguradas, como la gestión de dependencias, la construcción de la aplicación, la publicación y la integración con servicios nativos sin necesidad de configurar manualmente cada aspecto. Expo es especialmente útil para principiantes o para aquellos que desean acelerar el proceso de desarrollo, ya que elimina muchas de las complejidades asociadas con la configuración y el mantenimiento de un proyecto React Native desde cero.

• Menciona dos ventajas y una posible limitación de trabajar con Expo frente a una configuración más 
manual o nativa. 
### Respuesta
Ventajas:
1. Facilidad de uso: Expo simplifica el proceso de desarrollo al proporcionar una configuración predefinida y herramientas integradas, lo que permite a los desarrolladores centrarse en la creación de la aplicación en lugar de preocuparse por la configuración y el mantenimiento.
2. Acceso a funcionalidades nativas: Expo ofrece una amplia gama de APIs y servicios que permiten a los desarrolladores acceder a funcionalidades nativas sin necesidad de escribir código específico para cada plataforma, lo que acelera el desarrollo y mejora la compatibilidad entre plataformas.
Limitación:
1. Limitaciones en la personalización: Aunque Expo ofrece muchas funcionalidades, puede haber limitaciones en cuanto a la personalización y el acceso a ciertas características nativas que no están soportadas por Expo. Esto puede ser un inconveniente para proyectos que requieren funcionalidades específicas o una mayor flexibilidad en la configuración.
• Indica en qué escenarios recomendarías Expo para un curso o proyecto académico. 

### Respuesta
Recomendaría Expo para un curso o proyecto académico en los siguientes escenarios:
1. Proyectos de introducción al desarrollo móvil: Expo es ideal para estudiantes que están comenzando a aprender sobre desarrollo móvil, ya que simplifica el proceso de configuración y permite a los estudiantes centrarse en aprender los conceptos básicos de React Native sin preocuparse por la complejidad de la configuración nativa.
2. Proyectos con plazos ajustados: Si el proyecto tiene un plazo limitado, Expo puede acelerar el desarrollo al proporcionar herramientas y servicios integrados que reducen el tiempo necesario para configurar y mantener el proyecto, permitiendo a los estudiantes entregar un producto funcional en menos tiempo.
 
 
Punto 7. Teórico: nombre de la aplicación 
 
• Explica dónde se define el nombre visible de una aplicación creada con Expo y React Native. 
### Respuesta
El nombre visible de una aplicación creada con Expo y React Native se define en el archivo `app.json`, específicamente en la propiedad `name`. Este nombre es el que se muestra a los usuarios cuando instalan la aplicación en sus dispositivos y también puede aparecer en la pantalla de inicio del dispositivo, dependiendo de la configuración del sistema operativo.
• Analiza la siguiente afirmación: “Cambiar el nombre de la carpeta del proyecto cambia automáticamente 
el nombre que verá el usuario cuando instale la app”. ¿Es verdadera o falsa? Justifica.
### Respuesta
La afirmación es falsa. Cambiar el nombre de la carpeta del proyecto no afecta automáticamente el nombre que verá el usuario cuando instale la app, ya que el nombre visible de la aplicación se define en el archivo `app.json` y no está vinculado al nombre de la carpeta del proyecto. Para cambiar el nombre que verá el usuario, es necesario modificar la propiedad `name` en el archivo `app.json`, independientemente del nombre de la carpeta del proyecto.
• Menciona además en qué otros lugares puede reflejarse el nombre de la aplicación durante el desarrollo 
o publicación
### Respuesta
El nombre de la aplicación también puede reflejarse en otros lugares durante el desarrollo o publicación, como:
1. En la pantalla de inicio del dispositivo, donde se muestra el ícono de la aplicación junto con su nombre.
2. En la tienda de aplicaciones (Google Play Store o Apple App Store), donde se muestra el nombre de la aplicación junto con su descripción y otros detalles.
3. En la barra de título de la aplicación cuando se ejecuta en un emulador o dispositivo, dependiendo de la configuración del sistema operativo.
4. En los registros de la aplicación y en la consola de desarrollo, donde el nombre de la aplicación puede aparecer en los mensajes de depuración y errores, facilitando la identificación de la aplicación durante el proceso de desarrollo.