const storedUsername = "admin";
const storedPassword = "22446";

const username = prompt("Enter your username:");
const password = prompt("Enter your password:");

if (username === storedUsername && password === storedPassword) {
    console.log("Login successful!");
}else {
    console.log("Invalid credentials.");
}
