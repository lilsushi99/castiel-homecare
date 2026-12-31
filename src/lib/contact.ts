/** [CONFIRM] Replace only with verified business contact details. */
function confirmedCalendly() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_CALENDLY_URL || "");
    return url.protocol === "https:" &&
      (url.hostname === "calendly.com" ||
        url.hostname.endsWith(".calendly.com"))
      ? url.href
      : null;
  } catch {
    return null;
  }
}
export const contactDetails = {
  phone: null as string | null,
  whatsapp: null as string | null,
  instagram: null as string | null,
  x: null as string | null,
  calendly: confirmedCalendly(),
};
