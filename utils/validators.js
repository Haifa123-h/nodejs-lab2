function validateEvent(event) { 
const errors = []; 
// Check title 
if (!event.title || event.title.trim() === '') { 
    errors.push('Event title is required'); 
  } 
else if (event.title.length > 100) { 
    errors.push('Title cannot exceed 100 characters'); 
  } 
// Check date 
if (!event.date) { 
    errors.push('Event date is required'); 
  } 
else if (new Date(event.date) <= new Date()) { 
    errors.push('Event date must be in the future'); 
  } 
// Check capacity 
if (!event.capacity || event.capacity < 1) { 
    errors.push('Capacity must be at least 1'); 
  } 
return { 
isValid: errors.length === 0, 
errors: errors 
  }; 
} 
function validateEmail(email) { 
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
return emailRegex.test(email); 
} 
function validatePassword(password) { 
if (password.length < 6) { 
return { isValid: false, message: 'Password must be at least 6 characters' }; 
  } 
return { isValid: true }; 
} 
// Validate username: only letters, numbers, underscores, 3–16 characters
function validateUsername(username) {
  const regex = /^[a-zA-Z0-9_]{3,16}$/;
  return regex.test(username);
}

// Validate phone number: allows optional +, spaces, dashes, parentheses
function validatePhoneNumber(phone) {
  const regex = /^\+?[0-9\s\-()]{7,20}$/;
  return regex.test(phone);
}

// Validate URL: checks for http/https, domain, optional path/query
function validateUrl(url) {
  const regex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/;
  return regex.test(url);
}

// EXPORT these functions so other files can use them
module.exports = { 
  validateEvent, 
  validateEmail, 
  validatePassword,
  validateUsername,
  validatePhoneNumber,
  validateUrl
}; 