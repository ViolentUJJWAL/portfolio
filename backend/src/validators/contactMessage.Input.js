const validateContactMessageInput = (data, isResponse = false) => {
  const errors = [];

  if (isResponse) {
    if (!data.adminResponse?.trim()) {
      errors.push("Response message is required");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  if (!data.name?.trim()) {
    errors.push("Name is required");
  }

  if (!data.email?.trim()) {
    errors.push("Email is required");
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Invalid email address");
  }

  if (!data.message?.trim()) {
    errors.push("Message is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = validateContactMessageInput;
