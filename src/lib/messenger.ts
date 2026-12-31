/** Anonymous-only Messenger boundary. No request/application/session data is passed. */
type MessengerSDK = Pick<
  typeof import("@intercom/messenger-js-sdk"),
  "default" | "boot" | "shutdown"
>;
let initialized = false;
export function mountMessenger(
  appId: string,
  load: () => Promise<MessengerSDK> = () =>
    import("@intercom/messenger-js-sdk"),
) {
  let disposed = false;
  let sdk: MessengerSDK | undefined;
  void load()
    .then((client) => {
      if (disposed) return;
      sdk = client;
      const settings = {
        app_id: appId,
        alignment: "right",
        background_color: "#000000",
        action_color: "#000000",
        hide_default_launcher: false,
        horizontal_padding: 20,
        vertical_padding: 20,
      };
      if (!initialized) {
        client.default(settings);
        initialized = true;
      } else client.boot(settings);
    })
    .catch(() => {
      /* Blocked third-party scripts must never break page navigation. */
    });
  return () => {
    disposed = true;
    sdk?.shutdown();
  };
}
