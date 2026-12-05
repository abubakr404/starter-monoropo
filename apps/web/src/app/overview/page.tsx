import { redirect } from "next/navigation";

/** Alias for the components gallery (Figma Overview naming). */
export default function OverviewRedirectPage() {
  redirect("/components");
}
