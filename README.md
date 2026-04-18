# Laboratorio Interactivo de Criptografía Aplicada

## 📋 Descripción General

Una Spark Page educativa interactiva y visual en español diseñada para estudiantes de preespecialidad en ciberseguridad. La página ofrece una experiencia práctica y moderna para comprender los fundamentos de la criptografía aplicada mediante ejercicios interactivos, laboratorios guiados con comandos reales de OpenSSL, y análisis de casos prácticos.

## 🎯 Objetivos del Laboratorio

- **Aplicar conceptos criptográficos** en escenarios reales
- **Dominar herramientas prácticas** como OpenSSL
- **Entender diferencias** entre hash, cifrado y firma digital
- **Identificar buenas y malas prácticas** en implementaciones
- **Analizar certificados TLS** de sitios web reales

## 🏗️ Estructura de la Página

### Secciones Principales (1-16):

1. **Portada** - Introducción visual atractiva
2. **Introducción** - Contexto del laboratorio
3. **Objetivo** - Metas de aprendizaje claras
4. **Conceptos a practicar** - Lista visual interactiva
5. **Pregunta de activación** - Slider de seguridad
6. **Conceptos mínimos** - Fundamentos con errores comunes
7. **Ejercicio 1** - Selección de mecanismo criptográfico
8. **Ejercicio 2** - Cifrado simétrico interactivo
9. **Ejercicio 3** - Comparación de modos de cifrado
10. **Ejercicio 4** - Cifrado asimétrico
11. **Ejercicio 5** - TLS 1.3 y Perfect Forward Secrecy
12. **Laboratorio 1** - Hash y firma digital con OpenSSL
13. **Laboratorio 2** - Análisis de certificado HTTPS real
14. **Caso Práctico** - TechCorp: Criptografía mal implementada
15. **Buenas prácticas** - Recomendaciones finales
16. **Cierre** - Conclusión y agradecimiento

## 🛠️ Laboratorios Prácticos

### Laboratorio 1: Hash y Firma Digital
```bash
# Crear documento de prueba
echo "Documento de prueba para firma digital" > documento.txt

# Generar par de claves RSA
openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048
openssl pkey -in private_key.pem -pubout -out public_key.pem

# Firmar el documento
openssl dgst -sha256 -sign private_key.pem -out documento.sig documento.txt

# Verificar la firma
openssl dgst -sha256 -verify public_key.pem -signature documento.sig documento.txt
```

### Laboratorio 2: Análisis de Certificados
```bash
# Conectar y obtener certificados
openssl s_client -connect www.google.com:443 -servername www.google.com -showcerts

# Analizar el certificado
openssl x509 -in servidor.pem -text -noout
openssl x509 -in servidor.pem -noout -purpose
```

## 🎨 Características Visuales

- **Diseño tecnológico moderno** con gradientes de colores cian y azul
- **Íconos de Font Awesome** para mejor visualización
- **Animaciones suaves** con CSS3 y JavaScript
- **Totalmente responsivo** para todos los dispositivos
- **Esquema de colores profesional** con tonos oscuros y acentos cian

## ⚡ Funciones Interactivas

### Simulaciones JavaScript:
- **Cifrado simétrico** - Simulación visual del proceso
- **Firma digital** - Generación de firmas simuladas
- **Análisis de certificados** - Inspección de certificados reales
- **Comparación de modos** - Diferencias entre ECB, CBC, CTR, GCM

### Herramientas educativas:
- **Botones de copiar al portapapeles** para comandos
- **Feedback inmediato** en ejercicios
- **Animaciones de scroll** para mejor experiencia
- **Menú de navegación sticky** con efecto blur

## 📚 Conceptos Clave Cubiertos

### Fundamentos:
- **Funciones hash** (SHA-256, SHA-3)
- **Cifrado simétrico** (AES, ChaCha20)
- **Cifrado asimétrico** (RSA, ECC)
- **Firma digital** (RSA, ECDSA)

### Modos de operación:
- **ECB** - Electrónico (no recomendado)
- **CBC** - Encadenamiento
- **CTR** - Contador
- **GCM** - Galois/Counter (recomendado)

### Seguridad avanzada:
- **TLS 1.3** - Protocolo moderno
- **Perfect Forward Secrecy** - Protección de sesiones pasadas
- **Validación de certificados** - Cadena de confianza

## 🎯 Ejercicios Prácticos

### Ejercicio 1: Selección de Mecanismo
Identifica cuándo usar hash, cifrado o firma digital según el escenario.

### Ejercicio 2: Cifrado Simétrico
Simulación interactiva de cifrado con entrada de texto y clave.

### Ejercicio 3: Modos de Cifrado
Comparación visual de ECB vs CBC con explicación de riesgos.

### Ejercicio 4: Algoritmos Asimétricos
Relación entre RSA, ECC, ECDHE y sus propósitos específicos.

### Ejercicio 5: TLS y PFS
Pregunta sobre Perfect Forward Secrecy con explicación detallada.

## 📖 Caso de Estudio: TechCorp

Una empresa ficticia que implementa criptografía "fuerte" pero comete errores críticos:

### Lo que hace bien:
- ✅ Usa HTTPS en todos los sitios
- ✅ Cifra bases de datos
- ✅ Implementa certificados válidos
- ✅ Firma software distribuido

### Lo que hace mal:
- ❌ Claves privadas hardcodeadas
- ❌ Reutiliza secretos entre ambientes
- ❌ No monitorea expiración de certificados
- ❌ Usa modo ECB para archivos

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Tailwind
- **JavaScript** - Interactividad y simulaciones
- **Font Awesome** - Íconos profesionales
- **Google Fonts** - Tipografías Inter y JetBrains Mono
- **Chart.js** - Visualizaciones de datos

## 🚀 Instalación y Uso

1. **Descargar** todos los archivos del proyecto
2. **Abrir** `index.html` en un navegador web moderno
3. **Navegar** por las secciones usando el menú superior
4. **Interactuar** con los ejercicios y laboratorios
5. **Practicar** los comandos OpenSSL en tu terminal

## 📋 Requisitos del Sistema

- Navegador web moderno (Chrome 80+, Firefox 75+, Safari 13+)
- OpenSSL instalado en el sistema (para laboratorios)
- Conexión a internet (para recursos externos como fuentes e íconos)

## 🎓 Aprendizaje Esperado

Al completar este laboratorio, los estudiantes serán capaces de:

1. **Distinguir** entre hash, cifrado y firma digital
2. **Implementar** firmas digitales con OpenSSL
3. **Analizar** certificados TLS de sitios web reales
4. **Identificar** modos de cifrado seguros vs inseguros
5. **Aplicar** buenas prácticas de criptografía
6. **Evitar** errores comunes de implementación

## 🔍 Evaluación Recomendada

- **Ejercicios interactivos** - Completar todos los ejercicios
- **Laboratorios prácticos** - Ejecutar comandos OpenSSL
- **Caso de estudio** - Analizar problemas de TechCorp
- **Preguntas de reflexión** - Verificar comprensión de conceptos

## 📞 Soporte

Este laboratorio está diseñado para ser autónomo. Los estudiantes pueden:
- **Repetir ejercicios** las veces que sea necesario
- **Consultar recursos externos** para profundizar
- **Practicar comandos** en su propio entorno
- **Aplicar conceptos** en proyectos reales

---

**Nota**: Este es un entorno educativo. Los comandos y simulaciones están diseñados para aprendizaje. En producción, implemente siempre las mejores prácticas y manténgase actualizado con las últimas recomendaciones de seguridad.