export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // At least 6 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/;
  return passwordRegex.test(password);
};

export const validateUsername = (username) => {
  // 3-20 characters, alphanumeric and underscores only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

export const validateAge = (age) => {
  const numAge = parseInt(age);
  return numAge >= 13 && numAge <= 120;
};

export const validateWeight = (weight) => {
  const numWeight = parseFloat(weight);
  return numWeight >= 30 && numWeight <= 300;
};

export const validateHeight = (height) => {
  const numHeight = parseFloat(height);
  return numHeight >= 100 && numHeight <= 250;
};