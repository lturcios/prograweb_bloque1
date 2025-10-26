/**
 * validators.js
 * Funciones de validación para el Sistema de Calificaciones UGB
 */

let GradeValidators = {
    /**
     * Valida el nombre del estudiante
     * @param {string} name - Nombre del estudiante
     * @returns {Object} - { isValid: boolean, message: string }
     */
    validateName(name) {
        if (!name || name.trim() === '') {
            return {
                isValid: false,
                message: APP_CONFIG.messages.errors.emptyName
            };
        }
        return { isValid: true, message: '' };
    },

    /**
     * Valida el código del estudiante
     * @param {string} code - Código del estudiante
     * @returns {Object} - { isValid: boolean, message: string }
     */
    validateCode(code) {
        if (!code || code.trim() === '') {
            return {
                isValid: false,
                message: APP_CONFIG.messages.errors.emptyCode
            };
        }
        return { isValid: true, message: '' };
    },

    /**
     * Valida que una calificación esté en el rango permitido
     * @param {number} grade - Calificación a validar
     * @returns {boolean}
     */
    isGradeInRange(grade) {
        const { min, max } = APP_CONFIG.grading.gradeRange;
        return grade >= min && grade <= max;
    },

    /**
     * Valida que una calificación sea un número válido
     * @param {*} grade - Valor a validar
     * @returns {boolean}
     */
    isValidNumber(grade) {
        return grade !== null &&
            grade !== undefined &&
            grade !== '' &&
            !isNaN(grade);
    },

    /**
     * Valida todas las calificaciones
     * @param {Object} grades - Objeto con todas las calificaciones
     * @returns {Object} - { isValid: boolean, message: string }
     */
    validateAllGrades(grades) {
        // Verificar que todas las notas estén ingresadas
        const allGradesEntered = Object.values(grades).every(
            grade => this.isValidNumber(grade)
        );

        if (!allGradesEntered) {
            return {
                isValid: false,
                message: APP_CONFIG.messages.errors.incompleteGrades
            };
        }

        // Verificar que todas las notas estén en el rango válido
        const allGradesInRange = Object.values(grades).every(
            grade => this.isGradeInRange(grade)
        );

        if (!allGradesInRange) {
            return {
                isValid: false,
                message: APP_CONFIG.messages.errors.invalidRange
            };
        }

        return { isValid: true, message: '' };
    },

    /**
     * Validación completa del formulario
     * @param {Object} student - Datos del estudiante
     * @param {Object} grades - Calificaciones
     * @returns {Object} - { isValid: boolean, message: string }
     */
    validateForm(student, grades) {
        // Validar nombre
        const nameValidation = this.validateName(student.name);
        if (!nameValidation.isValid) {
            return nameValidation;
        }

        // Validar código
        const codeValidation = this.validateCode(student.code);
        if (!codeValidation.isValid) {
            return codeValidation;
        }

        // Validar calificaciones
        const gradesValidation = this.validateAllGrades(grades);
        if (!gradesValidation.isValid) {
            return gradesValidation;
        }

        return { isValid: true, message: '' };
    }
};

// Hacer los validadores accesibles globalmente
window.GradeValidators = GradeValidators;
