import { LightningElement, track } from 'lwc';

export default class LeadForm extends LightningElement {
    @track form = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        interest: '',
        message: ''
    };

    @track errors = {};
    isSubmitting = false;
    hasSuccess = false;
    hasError = false;
    errorMessage = '';

    handleInput(event) {
        const { name, value } = event.target;
        this.form = { ...this.form, [name]: value };
        if (this.errors[name]) {
            const newErrors = { ...this.errors };
            delete newErrors[name];
            this.errors = newErrors;
        }
        this.hasError = false;
        this.errorMessage = '';
    }

    validate() {
        const errors = {};

        if (!this.form.firstName || !this.form.firstName.trim()) {
            errors.firstName = 'First Name is required.';
        }

        if (!this.form.lastName || !this.form.lastName.trim()) {
            errors.lastName = 'Last Name is required.';
        }

        if (!this.form.email || !this.form.email.trim()) {
            errors.email = 'Email is required.';
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(this.form.email)) {
                errors.email = 'Enter a valid email address.';
            }
        }

        this.errors = errors;
        return Object.keys(errors).length === 0;
    }

    handleSubmit(event) {
        event.preventDefault();

        if (!this.validate()) {
            this.hasError = true;
            this.errorMessage = 'Please fix the highlighted fields and try again.';
            this.hasSuccess = false;
            return;
        }

        this.isSubmitting = true;
        this.hasError = false;
        this.errorMessage = '';

        // Placeholder for server-side logic.
        // Replace this simulated timeout with an Apex call or other handler as needed.
        window.setTimeout(() => {
            this.isSubmitting = false;
            this.hasSuccess = true;

            const submittedEvent = new CustomEvent('leadsubmit', {
                detail: { ...this.form }
            });
            this.dispatchEvent(submittedEvent);

            this.form = {
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                company: '',
                interest: '',
                message: ''
            };
        }, 800);
    }
}