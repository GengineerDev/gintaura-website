export type InquiryValues = {
  name: string;
  email: string;
  mobile: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues | "consent", string>>;

const limits: Record<keyof InquiryValues, number> = {
  name: 100,
  email: 200,
  mobile: 30,
  message: 2000,
};

function text(form: FormData, field: string): string {
  const value = form.get(field);
  return typeof value === "string" ? value.trim() : "";
}

/** Accepts 09171234567, 639171234567 and +63 917 123 4567. */
export function normalizeMobile(value: string): string | null {
  const match = /^(?:\+?63|0)(9\d{9})$/.exec(value.replace(/[\s().-]/g, ""));
  return match ? `+63${match[1]}` : null;
}

export function validateInquiry(form: FormData): {
  values: InquiryValues;
  errors: InquiryErrors;
} {
  const values: InquiryValues = {
    name: text(form, "name").replace(/\s+/g, " "),
    email: text(form, "email"),
    mobile: text(form, "mobile"),
    message: text(form, "message"),
  };
  const errors: InquiryErrors = {};

  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email && !values.mobile) {
    errors.email = "Please enter an email address or a mobile number, so we can reply.";
  }
  if (values.email && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(values.email)) {
    errors.email = "Please check your email address. Example: maria@example.com";
  }
  if (values.mobile && !normalizeMobile(values.mobile)) {
    errors.mobile = "Please check your mobile number. Example: 0917 123 4567";
  }
  if (!values.message) errors.message = "Please write your message.";
  for (const field of Object.keys(limits) as (keyof InquiryValues)[]) {
    if (values[field].length > limits[field]) {
      errors[field] = `Please use ${limits[field]} characters or fewer.`;
    }
  }
  if (form.get("consent") !== "yes") {
    errors.consent = "Please tick this box so we can use your details to reply.";
  }
  return { values, errors };
}
