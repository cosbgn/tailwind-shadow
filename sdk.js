import { createApp } from "vue";
import vueApp from "./sdk.vue";
import sdkCss from "./sdk.css?inline"; // Vite or similar bundlers support '?inline'

const useShadow = true

const host = document.createElement('div');
host.id = 'sdk-host';
document.body.appendChild(host);

if (useShadow) {
  // create a CLOSED shadow root
  const shadow = host.attachShadow({ mode: 'closed' });

  // inject CSS inline into the shadow root
  const style = document.createElement('style');
  style.textContent = sdkCss;
  shadow.appendChild(style);

  // create a mount point inside the closed shadow root and mount the Vue app there
  const mountPoint = document.createElement('div');
  shadow.appendChild(mountPoint);

  createApp(vueApp).mount(mountPoint);
} else {
  // inject CSS inline into the document head
  const style = document.createElement('style');
  style.textContent = sdkCss;
  document.head.appendChild(style);

  // mount Vue app directly to the host element
  createApp(vueApp).mount(host);
}
