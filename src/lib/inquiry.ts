/** Shared by the form and the API. Kept free of Zod so the form's initial bundle stays small. */
export const inquirySubjects = [
  "Daily Stay Inquiry",
  "Weekly Stay Inquiry",
  "Room Rates",
  "General Inquiry",
] as const;

export const inquiryLimits = {
  fullName: 100,
  email: 254,
  phone: 30,
  message: 2000,
} as const;

/** Hidden field that people never see; anything in it means the sender is a bot. */
export const honeypotField = "company_website";
