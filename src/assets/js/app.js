/**
 * app.js
 * Aplicación principal Vue.js para el Sistema de Calificaciones UGB
 */

const { createApp } = Vue;

const GradeCalculatorApp = {
    data() {
        return {
            // Datos del estudiante
            student: {
                name: '',
                code: ''
            },

            // Calificaciones
            grades: {
                block1: null,
                block2: null,
                block3: null,
                finalProject: null,
            },

            // Estado de la aplicación
            finalAverage: 0,
            showResult: false,
            validationMessage: ''
        };
    },

    computed: {
        /**
         * Calcula si el estudiante aprobó
         * @returns {boolean}
         */
        isApproved() {
            return this.finalAverage >= APP_CONFIG.grading.passingGrade;
        },

        /**
         * Obtiene el texto del estado de aprobación
         * @returns {string}
         */
        statusText() {
            return this.isApproved ? '✓ APROBADO' : '✗ REPROBADO';
        },

        /**
         * Calcula las calificaciones ponderadas de cada bloque
         * @returns {Object}
         */
        weightedGrades() {
            const weights = APP_CONFIG.grading.weights;
            return {
                block1: this.grades.block1 * weights.block1,
                block2: this.grades.block2 * weights.block2,
                block3: this.grades.block3 * weights.block3,
                finalProject: this.grades.finalProject * weights.finalProject
            };
        }
    },

    methods: {
        /**
         * Calcula el promedio ponderado de las calificaciones
         */
        calculateAverage() {
            // Validar el formulario completo
            const validation = GradeValidators.validateForm(
                this.student,
                this.grades
            );

            // Si hay errores de validación, mostrarlos y salir
            if (!validation.isValid) {
                this.validationMessage = validation.message;
                this.showResult = false;
                return;
            }

            // Limpiar mensaje de validación
            this.validationMessage = '';

            // Calcular promedio ponderado usando los pesos configurados
            const weights = APP_CONFIG.grading.weights;
            this.finalAverage =
                (this.grades.block1 * weights.block1) +
                (this.grades.block2 * weights.block2) +
                (this.grades.block3 * weights.block3) +
                (this.grades.finalProject * weights.finalProject);

            // Mostrar resultado
            this.showResult = true;

            // Scroll suave hacia el resultado
            this.scrollToResult();

            // Log para debugging (opcional)
            this.logCalculation();
        },

        /**
         * Reinicia el formulario a su estado inicial
         */
        resetForm() {
            // Confirmar si hay datos ingresados
            if (this.hasData() && !confirm('¿Está seguro de limpiar el formulario?')) {
                return;
            }

            // Reiniciar datos del estudiante
            this.student = {
                name: '',
                code: ''
            };

            // Reiniciar calificaciones
            this.grades = {
                block1: null,
                block2: null,
                block3: null,
                finalProject: null
            };

            // Reiniciar estado
            this.finalAverage = 0;
            this.showResult = false;
            this.validationMessage = '';

            console.log(APP_CONFIG.messages.success.reset);
        },

        /**
         * Verifica si hay datos ingresados en el formulario
         * @returns {boolean}
         */
        hasData() {
            return this.student.name !== '' ||
                this.student.code !== '' ||
                Object.values(this.grades).some(grade => grade !== null);
        },

        /**
         * Hace scroll suave hacia el resultado
         */
        scrollToResult() {
            setTimeout(() => {
                const resultCard = document.querySelector('.result-card');
                if (resultCard) {
                    resultCard.scrollIntoView({
                        behavior: APP_CONFIG.ui.scrollBehavior,
                        block: APP_CONFIG.ui.scrollBlock
                    });
                }
            }, APP_CONFIG.ui.animationSpeed);
        },

        /**
         * Formatea un número a la cantidad de decimales configurada
         * @param {number} value - Valor a formatear
         * @returns {string}
         */
        formatGrade(value) {
            return value.toFixed(APP_CONFIG.grading.decimals);
        },

        /**
         * Registra información del cálculo en consola (debugging)
         */
        logCalculation() {
            console.group('📊 Cálculo de Calificaciones');
            console.log('Estudiante:', this.student.name);
            console.log('Código:', this.student.code);
            console.log('Calificaciones:', this.grades);
            console.log('Promedio Final:', this.formatGrade(this.finalAverage));
            console.log('Estado:', this.statusText);
            console.groupEnd();
        },

        /**
         * Exportar los datos a formato JSON (en desarrollo)
         * @returns {string}
         */
        exportData() {
            const data = {
                student: this.student,
                grades: this.grades,
                average: this.finalAverage,
                approved: this.isApproved,
                timestamp: new Date().toISOString()
            };
            return JSON.stringify(data, null, 2);
        }
    },

    mounted() {
        console.log(`%c${APP_CONFIG.app.name} v${APP_CONFIG.app.version}`,
            'color: #003366; font-size: 16px; font-weight: bold;');
        console.log('✅ Aplicación inicializada correctamente');
    }
};

// Crear y montar la aplicación Vue
createApp(GradeCalculatorApp).mount('#app');
