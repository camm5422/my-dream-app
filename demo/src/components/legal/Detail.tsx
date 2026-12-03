import { site } from "@/lib/site";

/** A business detail from content/site.json, or a visible placeholder while it is empty. */
export function Detail({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <span className="placeholder">Placeholder: {label}</span>;
}

export function ContactEmail() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>;
}
