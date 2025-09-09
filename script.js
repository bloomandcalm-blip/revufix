document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.querySelector('input[name="name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const message = document.querySelector('textarea[name="message"]').value;

    if (name && email && message) {
        alert('Message sent successfully! We will get in touch soon.');
        
        // Here you can add code to send the data to an email service.
        // Netlify Forms is a great free option for this: https://docs.netlify.com/forms/setup/
        
        // Clear the form
        this.reset();
    } else {
        alert('Please fill in all fields.');
    }
});