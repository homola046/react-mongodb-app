const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateRegisterForm(formData, options= {}) {
  const { requireImage = true } = options;
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegexUpper = /^(?=.*[A-Z])/;
  const passwordRegexLower = /^(?=.*[a-z])/;
  const passwordRegexNum = /(?=.*\d)/;

  // name
  if (!formData.name || !formData.name.trim()) {
    errors.name = "Enter name!";
  } else if (formData.name.trim().length < 2) {
    errors.name = "The name must have at least 2 char!";
  }

  // surname
  if (!formData.surname || !formData.surname.trim()) {
    errors.surname = "Enter surname!";
  } else if (formData.surname.trim().length < 2) {
    errors.surname = "The surname must have at least 2 char.";
  }

  // email
  if (!formData.email || !formData.email.trim()) {
    errors.email = "Enter e-mail!";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Enter a valid e-mail address!";
  }

  // age
  const numericAge = Number(formData.age);
  if (formData.age === "" || formData.age === null || formData.age === undefined) {
    errors.age = "Enter age!";
  } else if (!Number.isInteger(numericAge)) {
    errors.age = "Age must be an integer.";
  } else if (formData.age < 18) {
    errors.age = "No legal age.";
  }

  // image (upload souboru)
  const file = formData.image;
  if (!file) {
    if (requireImage) {
      errors.image = "Upload image.";
    }
  } else {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.image = "Allowed image formats are JPG, PNG, WEBP or GIF.";
    } else if (file.size > MAX_IMAGE_SIZE_BYTES) {
      errors.image = "MThe maximum image size is 5 MB.";
    }
  }

  // password
  if (!formData.password) {
    errors.password = "Enter password!";
  } else if (formData.password.length < 8) {
    errors.password = "Password should be 8 characters long!";
  } else if (!passwordRegexUpper.test(formData.password)) {
    errors.password = "Password must contain at least 1 uppercase letter!";
  } else if (!passwordRegexLower.test(formData.password)) {
    errors.password = "Password must contain at least 1 lowercase letter!";
  } else if (!passwordRegexNum.test(formData.password)) {
    errors.password = "Password must have at least 1 digit!";
  }

  // confirmPassword
  if (!formData.confirmPassword) {
    errors.confirmPassword = "Enter confirm password!";
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Password don't match!";
  }

  return errors;
}

export function validateLoginForm(formData) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // email
  if (!formData.email || !formData.email.trim()) {
    errors.email = "Enter e-mail!";
  } else if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Enter a valid e-mail address!";
  }

  // password
  if (!formData.password) {
    errors.password = "Enter password!";
  }

  return errors;
}

export function validateNotesForm(title, content) {
  const errors = {};

  // title
  if (!title || !title.trim()) {
    errors.title = "Enter title!";
  }

  // content
  if (!content || !content.trim()) {
    errors.content = "Enter content!";
  }

  return errors;
}