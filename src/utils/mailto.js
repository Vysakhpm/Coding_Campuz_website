export const ENQUIRY_EMAIL = "codingcampuz@gmail.com";

export const buildMailtoLink = ({ subject, body, to = ENQUIRY_EMAIL }) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return query ? `mailto:${to}?${query}` : `mailto:${to}`;
};
