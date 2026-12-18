/* Firebase Cloud Messaging service worker – shows notifications when the tab is closed/in background.
   Firebase web config is passed by the app in the query string when registering this worker. */
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

const cfg = JSON.parse(new URL(self.location).searchParams.get("cfg") || "null");
if (cfg) {
  firebase.initializeApp(cfg);
  const messaging = firebase.messaging();
  // Payloads with a `notification` block are displayed automatically by the browser/FCM SDK.
  // For data-only payloads we show one ourselves:
  messaging.onBackgroundMessage((payload) => {
    if (payload.notification) return;
    const d = payload.data || {};
    self.registration.showNotification(d.title || "Geeggle", { body: d.body || "", icon: "/assets/images/geeggle-logo.webp", data: { link: d.link || "/" } });
  });
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const d = event.notification.data || {};
  const link = (d.FCM_MSG && d.FCM_MSG.data && d.FCM_MSG.data.link) || (d.FCM_MSG && d.FCM_MSG.fcmOptions && d.FCM_MSG.fcmOptions.link) || d.link || "/";
  const url = new URL(link, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if ("focus" in c) { c.navigate(url); return c.focus(); }
      return self.clients.openWindow(url);
    })
  );
});
