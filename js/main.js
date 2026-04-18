// Funciones principales para el Laboratorio de Criptografía

// Navegación suave
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Manejo del menú móvil
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Cerrar menú al hacer clic en un enlace
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
    
    // Navegación suave para enlaces
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Cerrar menú móvil si está abierto
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }
        });
    });
    
    // Actualizar barra de seguridad
    const securitySlider = document.getElementById('security-slider');
    const securityLevel = document.getElementById('security-level');
    
    if (securitySlider && securityLevel) {
        securitySlider.addEventListener('input', function() {
            updateSecurityLevel(this.value);
        });
    }
    
    // Scroll reveal animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
});

// Actualizar nivel de seguridad
function updateSecurityLevel(value) {
    const securityLevel = document.getElementById('security-level');
    const feedback = document.getElementById('security-feedback');
    
    if (!securityLevel) return;
    
    let emoji, text, color;
    
    if (value <= 3) {
        emoji = '🚨';
        text = 'Muy inseguro';
        color = '#ef4444';
    } else if (value <= 6) {
        emoji = '⚠️';
        text = 'Bastante inseguro';
        color = '#f59e0b';
    } else if (value <= 8) {
        emoji = '🔒';
        text = 'Razonablemente seguro';
        color = '#10b981';
    } else {
        emoji = '🛡️';
        text = 'Extremadamente seguro';
        color = '#10b981';
    }
    
    securityLevel.textContent = `${emoji} ${text}`;
    securityLevel.style.color = color;
    
    if (feedback) {
        feedback.classList.remove('hidden');
    }
}

// Mostrar retroalimentación de seguridad
function showSecurityFeedback() {
    const feedback = document.getElementById('security-feedback');
    if (feedback) {
        feedback.classList.remove('hidden');
    }
}

// Funciones para ejercicios interactivos
function selectAnswer(exercise, question, answer) {
    const feedbackElement = document.getElementById(`feedback-${exercise}-${question}`);
    if (!feedbackElement) return;
    
    let isCorrect = false;
    let feedbackText = '';
    
    // Lógica de respuestas correctas
    if (exercise === 1 && question === 'A') {
        if (answer === 'hash') {
            isCorrect = true;
            feedbackText = '✅ Correcto. Hash con salt es el método apropiado para contraseñas. No es reversible y detecta cambios.';
        } else {
            feedbackText = '❌ Incorrecto. El cifrado simétrico es reversible y la firma digital no es necesaria para contraseñas.';
        }
    }
    
    // Mostrar feedback
    feedbackElement.innerHTML = `
        <div class="feedback ${isCorrect ? 'correct' : 'incorrect'}">
            ${feedbackText}
        </div>
    `;
    feedbackElement.classList.remove('hidden');
    
    // Actualizar botones
    const buttons = document.querySelectorAll(`[onclick*="selectAnswer(${exercise}, '${question}'"]`);
    buttons.forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
    });
    
    const selectedBtn = document.querySelector(`[onclick*="selectAnswer(${exercise}, '${question}', '${answer}')"]`);
    if (selectedBtn) {
        selectedBtn.classList.add(isCorrect ? 'correct' : 'incorrect');
    }
}

// Simulación de cifrado simétrico
function simulateSymmetricEncryption() {
    const plaintext = document.getElementById('plaintext').value;
    const key = document.getElementById('symmetric-key').value;
    const resultElement = document.getElementById('encryption-result');
    
    if (!plaintext || !key || key.length < 8) {
        resultElement.innerHTML = '<span class="text-red-400">Por favor ingresa texto válido y una clave de al menos 8 caracteres.</span>';
        return;
    }
    
    // Simulación simple de cifrado (no criptográficamente segura)
    const encrypted = btoa(plaintext + '|' + key).substring(0, 50) + '...';
    
    resultElement.innerHTML = `
        <div class="space-y-2">
            <div><strong>Texto cifrado (simulado):</strong></div>
            <div class="bg-gray-900 p-3 rounded font-mono text-xs break-all">${encrypted}</div>
            <div class="text-gray-400 text-sm mt-2">
                <i class="fas fa-info-circle mr-1"></i>
                Este es un ejemplo simulado. En producción usa AES-256-GCM.
            </div>
        </div>
    `;
}

// Comparación de modos de cifrado
function compareMode(mode) {
    const originalText = document.getElementById('original-text').value;
    const comparisonElement = document.getElementById('mode-comparison');
    
    if (!originalText) {
        comparisonElement.innerHTML = '<span class="text-red-400">Por favor ingresa texto para comparar.</span>';
        return;
    }
    
    let comparisonHTML = '<div class="space-y-4">';
    
    if (mode === 'ECB') {
        comparisonHTML += `
            <div class="bg-red-900/30 border border-red-500/30 rounded p-4">
                <h5 class="text-red-300 font-semibold mb-2">ECB - Modo Electrónico de Libro de Código</h5>
                <div class="text-gray-300 text-sm space-y-2">
                    <p><strong>Problema:</strong> Revela patrones en los datos</p>
                    <p><strong>Uso:</strong> No recomendado para la mayoría de aplicaciones</p>
                    <p><strong>Característica:</strong> Cada bloque se cifra independientemente</p>
                </div>
            </div>
        `;
    } else if (mode === 'CBC') {
        comparisonHTML += `
            <div class="bg-yellow-900/30 border border-yellow-500/30 rounded p-4">
                <h5 class="text-yellow-300 font-semibold mb-2">CBC - Modo de Encadenamiento de Bloques</h5>
                <div class="text-gray-300 text-sm space-y-2">
                    <p><strong>Ventaja:</strong> Más seguro que ECB</p>
                    <p><strong>Requisito:</strong> Requiere IV único por mensaje</p>
                    <p><strong>Uso:</strong> Común pero requiere cuidado con el IV</p>
                </div>
            </div>
        `;
    }
    
    comparisonHTML += `
        <div class="bg-gray-900 p-3 rounded font-mono text-xs">
            <div class="text-gray-400">Texto original:</div>
            <div class="text-cyan-300">${originalText}</div>
            <div class="text-gray-400 mt-2">Modo: ${mode}</div>
            <div class="text-yellow-300 mt-2">[Simulación: Los bloques se procesarían diferente según el modo]</div>
        </div>
    </div>`;
    
    comparisonElement.innerHTML = comparisonHTML;
}

// Simulación de firma digital
function simulateDigitalSignature() {
    const message = document.getElementById('sign-message').value;
    const resultElement = document.getElementById('signature-result');
    
    if (!message) {
        resultElement.innerHTML = '<span class="text-red-400">Por favor ingresa un mensaje para firmar.</span>';
        return;
    }
    
    // Simulación de firma digital
    const signature = btoa(message + '|RSA-SHA256|SIGNED').substring(0, 60) + '...';
    const timestamp = new Date().toISOString();
    
    resultElement.innerHTML = `
        <div class="space-y-3">
            <div class="bg-green-900/30 border border-green-500/30 rounded p-3">
                <div class="text-green-300 font-semibold mb-1">✅ Firma generada exitosamente</div>
                <div class="text-gray-300 text-sm">Mensaje firmado digitalmente</div>
            </div>
            <div class="bg-gray-900 p-3 rounded font-mono text-xs">
                <div class="text-gray-400">Firma (simulada):</div>
                <div class="text-cyan-300 break-all">${signature}</div>
            </div>
            <div class="text-gray-400 text-xs">
                <strong>Algoritmo:</strong> RSA-SHA256 | <strong>Fecha:</strong> ${timestamp}
            </div>
            <div class="text-gray-400 text-xs mt-2">
                <i class="fas fa-info-circle mr-1"></i>
                Esta firma garantiza que solo el poseedor de la clave privada pudo haber firmado este mensaje.
            </div>
        </div>
    `;
}

// Análisis de certificados
function analyzeCertificate() {
    const urlInput = document.getElementById('website-url');
    const analysisElement = document.getElementById('certificate-analysis');
    const url = urlInput.value.trim();
    
    if (!url) {
        analysisElement.innerHTML = '<span class="text-red-400">Por favor ingresa una URL válida.</span>';
        return;
    }
    
    // Simulación de análisis de certificado
    const domains = ['google.com', 'github.com', 'microsoft.com', 'amazon.com'];
    const randomDomain = domains[Math.floor(Math.random() * domains.length)];
    const certInfo = {
        subject: `CN=${randomDomain}`,
        issuer: 'DigiCert Inc',
        validFrom: '2024-01-01',
        validUntil: '2025-01-01',
        algorithm: 'ECDSA',
        keySize: '256 bits',
        serialNumber: Math.random().toString(36).substring(2, 15).toUpperCase(),
        fingerprint: Math.random().toString(36).substring(2, 20).toUpperCase()
    };
    
    analysisElement.innerHTML = `
        <div class="space-y-3">
            <div class="bg-cyan-900/30 border border-cyan-500/30 rounded p-3">
                <div class="text-cyan-300 font-semibold mb-2">Análisis completado</div>
                <div class="text-gray-300 text-sm">Certificado de ${url} analizado</div>
            </div>
            <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                    <span class="text-gray-400">Dominio:</span>
                    <span class="text-white">${certInfo.subject}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-400">Emisor:</span>
                    <span class="text-white">${certInfo.issuer}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-400">Válido hasta:</span>
                    <span class="text-white">${certInfo.validUntil}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-400">Algoritmo:</span>
                    <span class="text-white">${certInfo.algorithm}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-400">Tamaño de clave:</span>
                    <span class="text-white">${certInfo.keySize}</span>
                </div>
            </div>
            <div class="bg-green-900/30 border border-green-500/30 rounded p-2 mt-3">
                <div class="text-green-300 text-xs">
                    <i class="fas fa-check-circle mr-1"></i>
                    Certificado válido y confiable
                </div>
            </div>
        </div>
    `;
}

// Verificar PFS
function checkPFS(answer) {
    const resultElement = document.getElementById('pfs-result');
    if (!resultElement) return;
    
    const isCorrect = answer === false;
    
    resultElement.innerHTML = `
        <div class="bg-${isCorrect ? 'green' : 'red'}-900/30 border border-${isCorrect ? 'green' : 'red'}-500/30 rounded p-4">
            <div class="text-${isCorrect ? 'green' : 'red'}-400 font-semibold mb-2">
                ${isCorrect ? '¡Correcto!' : 'Incorrecto'}
            </div>
            <p class="text-gray-300 text-sm">
                ${isCorrect ? 
                    'Con PFS (Perfect Forward Secrecy), cada sesión usa claves efímeras generadas con ECDHE. Incluso si la clave privada del certificado es comprometida, las sesiones pasadas permanecen seguras.' :
                    'Con PFS habilitado, las sesiones pasadas permanecen seguras incluso si la clave privada es comprometida.'
                }
            </p>
        </div>
    `;
    
    resultElement.classList.remove('hidden');
}

// Copiar al portapapeles
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(function() {
        // Mostrar notificación temporal
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-cyan-600 text-white px-4 py-2 rounded-lg shadow-lg z-50';
        notification.innerHTML = '<i class="fas fa-check mr-2"></i>Comando copiado al portapapeles';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }).catch(function(err) {
        console.error('Error al copiar:', err);
    });
}

// Ejecutar comando (simulado)
function executeCommand(step) {
    const resultElement = document.getElementById(`${step}-result`);
    if (!resultElement) return;
    
    // Simular ejecución con delay
    resultElement.innerHTML = '<div class="loading"></div> Ejecutando comando...';
    resultElement.classList.remove('hidden');
    
    setTimeout(() => {
        resultElement.innerHTML = `<div class="text-green-400 font-semibold">✓ Comando ejecutado exitosamente</div>`;
    }, 1500);
}

// Mostrar respuestas de análisis
function showAnalysisAnswer(num) {
    const answerElement = document.getElementById(`analysis-${num}`);
    if (answerElement) {
        answerElement.classList.remove('hidden');
    }
}

// Verificar respuesta de ejercicio
function checkAnswer(exercise, correct) {
    const resultElement = document.getElementById(`${exercise}-result`);
    if (!resultElement) return;
    
    if (correct) {
        resultElement.innerHTML = `
            <div class="bg-green-900 bg-opacity-30 rounded border border-green-500 p-4">
                <div class="text-green-400 font-semibold mb-2">¡Correcto!</div>
                <p class="text-gray-300 text-sm">El cifrado simétrico es significativamente más rápido que el asimétrico, lo que lo hace ideal para cifrar grandes cantidades de datos.</p>
            </div>
        `;
    } else {
        resultElement.innerHTML = `
            <div class="bg-red-900 bg-opacity-30 rounded border border-red-500 p-4">
                <div class="text-red-400 font-semibold mb-2">Incorrecto</div>
                <p class="text-gray-300 text-sm">El cifrado asimétrico no es más seguro que el simétrico; cada uno tiene sus propósitos. El simétrico es más rápido para grandes volúmenes.</p>
            </div>
        `;
    }
    
    resultElement.classList.remove('hidden');
}

// Verificar modo de cifrado
function checkMode(mode) {
    const resultElement = document.getElementById('mode-result');
    if (!resultElement) return;
    
    if (mode === 'GCM') {
        resultElement.innerHTML = `
            <div class="text-green-400 font-semibold mb-2">¡Respuesta correcta!</div>
            <p class="text-gray-300 text-sm">GCM (Galois/Counter Mode) proporciona tanto confidencialidad como integridad en un solo modo de operación.</p>
        `;
    } else {
        resultElement.innerHTML = `
            <div class="text-red-400 font-semibold mb-2">Respuesta incorrecta</div>
            <p class="text-gray-300 text-sm">${mode} no proporciona integridad por sí solo. GCM es el único de estos que ofrece confidencialidad e integridad.</p>
        `;
    }
    
    resultElement.classList.remove('hidden');
}

// Asignar algoritmos
function matchAlgorithm(algorithm, purpose) {
    const resultElement = document.getElementById('algorithm-result');
    if (!resultElement) return;
    
    // Respuestas correctas simplificadas
    const correct = (algorithm === 'rsa' && (purpose === 'firma' || purpose === 'proteccion')) ||
                   (algorithm === 'ecdhe' && purpose === 'intercambio') ||
                   (algorithm === 'ecc' && purpose === 'autenticacion');
    
    if (correct) {
        resultElement.innerHTML = `
            <div class="text-green-400 font-semibold mb-2">Asignaciones correctas:</div>
            <ul class="text-gray-300 text-sm space-y-1">
                <li>• RSA: Firma digital y protección de secretos pequeños</li>
                <li>• ECC: Autenticación con claves más pequeñas</li>
                <li>• ECDHE: Intercambio de claves para Perfect Forward Secrecy</li>
                <li>• ECDSA: Firma digital eficiente</li>
            </ul>
        `;
    } else {
        resultElement.innerHTML = '<div class="text-red-400 text-sm">Inténtalo de nuevo. Revisa las características de cada algoritmo.</div>';
    }
    
    resultElement.classList.remove('hidden');
}

// Mostrar demo de cifrado
function showEncryptionDemo() {
    alert('Demo: En una implementación real, cifrar sin integridad permite ataques de manipación de ciphertext. Para proteger contra esto, usa modos autenticados como GCM o combina cifrado con HMAC.');
}

// Funciones auxiliares
function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function formatTimestamp() {
    return new Date().toISOString().replace('T', ' ').substring(0, 19);
}