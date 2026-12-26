// Rejects empty values and values made only of spaces
export const required = (label) => ({
  validate: (value) => value.trim() !== '' || `${label} is required`,
})
