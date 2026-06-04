const isValidUrl = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

const validateProjectInput = (
    data,
    isUpdate = false
) => {
    const errors = [];

    // Title
    if (!isUpdate || data.title !== undefined) {
        if (!data.title?.trim()) {
            errors.push("Project title is required");
        }
    }

    // Description
    if (!isUpdate || data.description !== undefined) {
        if (!data.description?.trim()) {
            errors.push("Project description is required");
        }
    }

    // Technologies
    if (!isUpdate || data.technologies !== undefined) {

        let technologies = data.technologies;

        if (typeof technologies === "string") {
            technologies = technologies
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);
        }

        if (
            !Array.isArray(technologies) ||
            technologies.length === 0
        ) {
            errors.push(
                "At least one technology is required"
            );
        }
    }

    // Github Link
    if (
        data.githubLink &&
        !isValidUrl(data.githubLink)
    ) {
        errors.push("Invalid github link");
    }

    // Live Link
    if (
        data.liveLink &&
        !isValidUrl(data.liveLink)
    ) {
        errors.push("Invalid live link");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

module.exports = validateProjectInput;