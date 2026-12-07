import { redirect } from "next/navigation";

// The project list lives on the home page (/#work). This route stays so old
// links and the curl output (proxy.ts rewrites it for curl) keep working.
export default function Projects() {
  redirect("/#work");
}
