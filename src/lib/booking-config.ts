/** [CONFIRM] Business configuration. Do not populate amounts or staffing rules
 * until Castiel confirms them. Null means unknown, never free or zero cleaners.
 */
export const bookingConfig = {
  stageMilliseconds: 6000,
  currency: "NGN",
  prices: {
    "Recurring home cleaning": null,
    "One-time cleaning": null,
    "Deep cleaning": null,
    "Move-in or move-out cleaning": null,
  } as Record<string, number | null>,
  cleanerTeams: {
    Flat: { "1": null, "2": null, "3": null, "4 or more": null },
    Bungalow: { "1": null, "2": null, "3": null, "4 or more": null },
    Duplex: { "1": null, "2": null, "3": null, "4 or more": null },
  } as Record<string, Record<string, 1 | 2 | null>>,
  status: "[CONFIRM]",
};
export const cleanerTeamFor = (home?: string, bedrooms?: string) =>
  home && bedrooms
    ? (bookingConfig.cleanerTeams[home]?.[bedrooms] ?? null)
    : null;
export const priceFor = (service?: string) =>
  service ? (bookingConfig.prices[service] ?? null) : null;
