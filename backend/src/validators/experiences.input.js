const validateExperienceInput = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.company !== undefined) {
    if (!data.company?.trim()) {
      errors.push("Company name is required");
    }
  }

  if (!isUpdate || data.position !== undefined) {
    if (!data.position?.trim()) {
      errors.push("Position is required");
    }
  }

  if (!isUpdate || data.description !== undefined) {
    if (!data.description?.trim()) {
      errors.push("Description is required");
    }
  }

  if (!isUpdate || data.startDate !== undefined) {
    if (!data.startDate) {
      errors.push("Start date is required");
    }
  }

  if ( data.startDate && data.endDate && new Date(data.endDate) < new Date(data.startDate)
  ) {
    errors.push("End date cannot be earlier than start date");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = validateExperienceInput;
