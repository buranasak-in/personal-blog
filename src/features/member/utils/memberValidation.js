export const MEMBER_RULES = {
    maxAvatarBytes: 2 * 1024 * 1024,
    minPasswordLength: 6,
  };
  
  export const PASSWORD_FIELDS = [
    {
      key: "currentPassword",
      label: "Current password",
      placeholder: "Current password",
      autoComplete: "current-password",
    },
    {
      key: "newPassword",
      label: "New password",
      placeholder: "New password",
      autoComplete: "new-password",
    },
    {
      key: "confirmPassword",
      label: "Confirm new password",
      placeholder: "Confirm new password",
      autoComplete: "new-password",
    },
  ];
  
  export function validateAvatarFile(file) {
    if (!file) return null;
    if (!file.type.startsWith("image/")) return "Please select an image file.";
    if (file.size > MEMBER_RULES.maxAvatarBytes) {
      return "Image must be 2MB or smaller.";
    }
    return null;
  }
  
  export function validateProfileForm({ name, username }) {
    const errors = {};
    if (!name?.trim()) errors.name = "Please enter your name.";
    if (!username?.trim()) errors.username = "Please enter a username.";
    return errors;
  }
  
  export function validateResetPasswordForm(
    { currentPassword, newPassword, confirmPassword },
    userPassword,
  ) {
    const errors = {};
  
    if (!currentPassword) {
      errors.currentPassword = "Please enter your current password.";
    } else if (userPassword && currentPassword !== userPassword) {
      errors.currentPassword = "Current password is incorrect.";
    }
  
    if (!newPassword) {
      errors.newPassword = "Please enter a new password.";
    } else if (newPassword.length < MEMBER_RULES.minPasswordLength) {
      errors.newPassword = `New password must be at least ${MEMBER_RULES.minPasswordLength} characters.`;
    } else if (userPassword && newPassword === userPassword) {
      errors.newPassword =
        "New password must be different from your current password.";
    }
  
    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your new password.";
    } else if (confirmPassword !== newPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
  
    return errors;
  }