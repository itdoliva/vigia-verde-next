export const registerServiceWorker = () => {
  if (!("serviceWorker" in navigator)) return;
  
  navigator.serviceWorker.register("/sw.js")
    .then((registration) => {
      console.log("Service Worker registered with scope:", registration.scope);
    })
    .catch((error) => {
      console.error("Service Worker registration failed:", error);
    });
}