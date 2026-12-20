const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignUpForm(values, existingUsers = []) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedUsername = values.username.trim().toLowerCase();
  const trimmedEmail = values.email.trim().toLowerCase();

  if (!trimmedName) {
    errors.name = "Please enter your full name.";
  }

  if (!trimmedUsername) {
    errors.username = "Please enter a username.";
  } else if (trimmedUsername.length < 3) {
    errors.username = "Username must be at least 3 characters.";
  } else if (
    existingUsers.some((u) => u.username.toLowerCase() === trimmedUsername)
  ) {
    errors.username = "This username is already taken.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  } else if (
    existingUsers.some((u) => u.email.toLowerCase() === trimmedEmail)
  ) {
    errors.email = "This email is already in use.";
  }

  if (!values.password) {
    errors.password = "Please enter a password.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Please enter your password.";
  }

  return errors;
}
