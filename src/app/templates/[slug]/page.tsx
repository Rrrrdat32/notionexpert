import { permanentRedirect } from "next/navigation";

/** Individual template pages are not public until launch. */
export default function TemplateRedirect() {
  permanentRedirect("/templates");
}
