export function extractErrorMessage(error) {
    let errorMessage = 'Unknown error';
    let messages = [];

    if (error && error.body) {
        // Field-level errors
        if (error.body.fieldErrors) {
            const fieldMessages = Object.values(error.body.fieldErrors)
                .flat()
                .map(e => e.message);
            messages.push(...fieldMessages);
        }

        // Page-level errors
        if (error.body.pageErrors) {
            const pageMessages = error.body.pageErrors.map(e => e.message);
            messages.push(...pageMessages);
        }

        // Generic message
        if (error.body.message) {
            messages.push(error.body.message);
        }
    }

    if (messages.length > 0) {
        errorMessage = messages.join(', ');
    }

    return errorMessage;
}