// Returns the form values as clean strings; anything missing or repeated becomes ''.
function formFields(body = {}) {
    const text = value => (typeof value === 'string' ? value : '');
    return {
        name: text(body.username).trim(),
        email: text(body.useremail).trim().toLowerCase(),
        password: text(body.userpassword)
    };
}

module.exports = formFields;
