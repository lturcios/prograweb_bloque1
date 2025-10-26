/**
 * config.js
 * Configuración global de la aplicación
 * Universidad Gerardo Barrios - Sistema de Calificaciones
 */

let APP_CONFIG = {
    // Información de la aplicación
    app: {
        name: 'Sistema de Calificaciones UGB',
        version: '1.0.0',
        author: 'Universidad Gerardo Barrios',
        description: 'Sistema de gestión de calificaciones estudiantiles'
    },

    // Configuración de calificaciones
    grading: {
        // Porcentajes de cada componente
        weights: {
            block1: 0.20,      // 20%
            block2: 0.20,      // 20%
            block3: 0.20,      // 20%
            finalProject: 0.40 // 40%
        },

        // Rango de notas permitido
        gradeRange: {
            min: 0,
            max: 10
        },

        // Nota mínima aprobatoria
        passingGrade: 6.0,

        // Decimales a mostrar
        decimals: 2
    },

    // Mensajes de validación
    messages: {
        errors: {
            emptyName: 'Por favor, ingrese el nombre del estudiante.',
            emptyCode: 'Por favor, ingrese el código del estudiante.',
            incompleteGrades: 'Por favor, ingrese todas las calificaciones.',
            invalidRange: 'Las calificaciones deben estar entre 0 y 10.',
            invalidFormat: 'Por favor, ingrese un valor numérico válido.'
        },
        success: {
            calculated: 'Promedio calculado exitosamente.',
            reset: 'Formulario reiniciado.'
        }
    },

    // Configuración de UI
    ui: {
        animationSpeed: 300,
        scrollBehavior: 'smooth',
        scrollBlock: 'center'
    },

    // Etiquetas de bloques
    blockLabels: {
        block1: 'Bloque 1',
        block2: 'Bloque 2',
        block3: 'Bloque 3',
        finalProject: 'Proyecto Final'
    }
};

// Hacer la configuración accesible globalmente
window.APP_CONFIG = APP_CONFIG;
