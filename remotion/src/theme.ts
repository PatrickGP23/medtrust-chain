import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSpace } from "@remotion/google-fonts/SpaceGrotesk";

export const { fontFamily: body } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export const { fontFamily: display } = loadSpace("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const C = {
  navy: "#0D1B2A",
  navyMid: "#12293F",
  navyLight: "#1A3A5C",
  brand: "#1A5276",
  teal: "#0F6E56",
  tealBright: "#17C093",
  alert: "#C0392B",
  alertBright: "#E8563F",
  cream: "#F8F9FA",
  muted: "#8FA6BC",
  amber: "#E0A458",
};

export const bgGradient = `linear-gradient(150deg, ${C.navy} 0%, ${C.navyMid} 45%, ${C.navyLight} 100%)`;
