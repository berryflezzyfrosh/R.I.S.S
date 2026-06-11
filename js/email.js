/* ====================
   EmailJS Integration
   ==================== */

// Initialize EmailJS
// NOTE: Replace 'YOUR_SERVICE_ID' with your actual EmailJS Service ID
// Get this from: https://dashboard.emailjs.com/
const EMAILJS_SERVICE_ID = 'service_barrycourage';
const EMAILJS_TEMPLATE_ID = 'template_85d0fnl';
const EMAILJS_PUBLIC_KEY = 'qm0Lq5Mc9JfATqPJa';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeEmailJS();
});

function initializeEmailJS() {
    // Initialize EmailJS with your public key
    if (typeof emailjs !== 'undefined') {
        try {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        } catch (error) {
            console.log('EmailJS not fully loaded yet. It will be initialized when needed.');
        }
    }
}

// Send email function
function sendEmail(templateParams) {
    return new Promise((resolve, reject) => {
        if (typeof emailjs === 'undefined') {
            reject(new Error('EmailJS library not loaded'));
            return;
        }

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(function(response) {
                resolve(response);
            })
            .catch(function(error) {
                reject(error);
            });
    });
}

// Alternative: FormSubmit.co endpoint (no setup required!)
async function sendEmailViaFormSubmit(formData) {
    try {
        const formElement = document.getElementById('contactForm');
        
        // Create FormData object from form
        const data = new FormData();
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        data.append('email', formData.email);
        data.append('phone', formData.phone);
        data.append('subject', formData.subject);
        data.append('message', formData.message);
        data.append('_captcha', 'false');
        
        // Send to FormSubmit
        const response = await fetch('https://formsubmit.co/berryflezzyfrosh@gmail.com', {
            method: 'POST',
            body: data
        });

        if (response.ok) {
            return { success: true };
        } else {
            throw new Error('Failed to send email');
        }
    } catch (error) {
        throw error;
    }
}

// SIMPLE IMPLEMENTATION - Use this for immediate Gmail integration
// You'll need to create a formspree account or use formsubmit.co
