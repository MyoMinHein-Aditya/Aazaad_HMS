const fs = require('fs');
const path = require('path');
const usersFilePath = path.join(__dirname, '..', 'DataBase', 'user.json');

function readUsers() {
    return JSON.parse(fs.readFileSync(usersFilePath, 'utf-8'));
}

function findByEmail(email) {
    return readUsers().find(user => user.email === email);
}

function findById(id) {
    return readUsers().find(user => user.id === id);
}

function hasRole(role) {
    return readUsers().some(user => user.role === role);
}

function addUser({ role, name, email, password }) {
    const users = readUsers();
    users.push({ id: users.length + 1, role, name, email, password });
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
}

module.exports = { findByEmail, findById, hasRole, addUser };
