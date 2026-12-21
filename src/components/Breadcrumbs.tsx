import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

interface BreadcrumbsProps {
  category: string;
  categorySlug: string;
  title: string;
}

export function Breadcrumbs({ category, categorySlug, title }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <Link href={`/${SITE_CONFIG.postRoute}`}>Guides</Link>
      <span aria-hidden="true">/</span>
      <Link href={`/category/${categorySlug}`}>{category}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
