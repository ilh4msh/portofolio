export const topics = ["Careers", "Collaboration", "Other"];
export const limits = { name: 100, email: 254, message: 4000 };
export type ContactField = keyof typeof limits;
export type Errors = Partial<Record<ContactField, string>>;

// A single mailbox only. Never interpret the address as a list of recipients.
const mailbox =
  /^[a-z\d!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z\d!#$%&'*+/=?^_`{|}~-]+)*@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i;

export function parseContact(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  if (raw.website || (raw.topic !== undefined && typeof raw.topic !== "string"))
    return null;
  const topic = raw.topic ?? "";
  if (topic && !topics.includes(topic)) return null;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const errors: Errors = {};
  if (!name) errors.name = "Please enter your name.";
  else if (
    name.length > limits.name ||
    /[\r\n]/.test(name) ||
    name.includes("\0")
  )
    errors.name = "Use a single line of up to 100 characters for your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > limits.email || !mailbox.test(email))
    errors.email = "Enter a valid email address, such as name@example.com.";
  if (!message) errors.message = "Please enter a message.";
  else if (message.length > limits.message || message.includes("\0"))
    errors.message =
      "Use up to 4,000 characters and remove any invalid characters.";
  if (Object.keys(errors).length) return { ok: false as const, errors };
  return { ok: true as const, data: { name, email, topic, message } };
}
