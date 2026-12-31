/** Public visual settings; a later admin UI can persist these values. */
export const siteSettings = {
  showHeroIcons: false,
  // Production always disables illustrative activity, even if this setting is true.
  sampleActivities: process.env.NODE_ENV !== "production",
};
