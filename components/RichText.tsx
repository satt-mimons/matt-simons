import Link from "next/link";
import type { Paragraph } from "@/content/home";

export function RichText({ paragraph }: { paragraph: Paragraph }) {
  return (
    <>
      {paragraph.map((segment, index) => {
        if (segment.href) {
          return (
            <Link key={index} href={segment.href} className="link-inline">
              {segment.text}
            </Link>
          );
        }

        if (segment.strong) {
          return <strong key={index}>{segment.text}</strong>;
        }

        if (segment.emphasis) {
          return <em key={index}>{segment.text}</em>;
        }

        return <span key={index}>{segment.text}</span>;
      })}
    </>
  );
}
