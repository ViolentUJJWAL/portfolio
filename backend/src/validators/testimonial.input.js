const validateTestimonialInput = (data, isStatusUpdate = false) => {
  const errors = [];

  if (isStatusUpdate) {
    const allowedStatus = ["Pending", "Approved", "Rejected"];

    if (!data.status || !allowedStatus.includes(data.status)) {
      errors.push("Invalid testimonial status");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  if (!data.name?.trim()) {
    errors.push("Name is required");
  }

  if (!data.message?.trim()) {
    errors.push("Message is required");
  }

  if (data.rating && (Number(data.rating) < 1 || Number(data.rating) > 5)) {
    errors.push("Rating must be between 1 and 5");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = validateTestimonialInput;
