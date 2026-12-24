export const validateRegisterForm = (form, options = {}) => {
  const errors = {};
  const { requireImage = true } = options;
  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PSW_REGEX_UPP = /^(?=.*[A-Z])/;
  const PSW_REGEX_LOW = /^(?=.*[a-z])/;
  const PSW_REGEX_NUM = /(?=.*\d)/;

  if (!form.name?.trim()) {
    errors.name = "Enter name!";
  }

  if (!form.surname?.trim()) {
    errors.surname = "Enter surname!";
  }

  if (!form.email?.trim()) {
    errors.email = "Enter email!";
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = "Enter valid email!";
  }

  const file = form.uploadImage;
  if (!file) {
    if (requireImage) {
      errors.uploadImage = "Upload image!";
    }
  } else {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.uploadImage = "Allowed image formats are JPG, PNG, WEBP or GIF.";
    } else if (file.size > MAX_IMAGE_SIZE_BYTES) {
      errors.uploadImage = "The maximum image size is 5 MB.";
    }
  }

  const numericAge = Number(form.age);
  if (form.age === "") {
    errors.age = "Enter age!";
  } else if (Number.isNaN(numericAge)) {
    errors.age = "Age must be an integer.";
  } else if (numericAge < 1 || numericAge > 130) {
    errors.age = "Number must be between 1 - 130";
  }

  if (!form.password) {
    errors.password = "Enter password!";
  } else if (form.password.length < 8) {
    errors.password = "Password should be 8 characters long!";
  } else if (!PSW_REGEX_UPP.test(form.password)) {
    errors.password = "Password must contain at least 1 uppercase letter!";
  } else if (!PSW_REGEX_LOW.test(form.password)) {
    errors.password = "Password must contain at least 1 lowercase letter!";
  } else if (!PSW_REGEX_NUM.test(form.password)) {
    errors.password = "Password must have at least 1 digit!";
  }

  if (!form.confirmpassword) {
    errors.confirmpassword = "Enter confirm password!";
  } else if (form.password !== form.confirmpassword) {
    errors.confirmpassword = "Password don't match!";
  }

  return errors;
};

export const validateLoginForm = (form) => {
  const errors = {};

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.email?.trim()) {
    errors.email = "Enter email!";
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = "Enter valid email!";
  }

  if (!form.password) {
    errors.password = "Enter password!";
  }

  return errors;
};
