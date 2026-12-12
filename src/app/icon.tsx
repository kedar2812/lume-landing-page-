import { iconImage } from "@/lib/icon";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";
export default function Icon() {
  return iconImage(96);
}
