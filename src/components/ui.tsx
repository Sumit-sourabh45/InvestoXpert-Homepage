import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Photo({
  name,
  alt = "",
  priority = false,
  sizes = "(max-width: 680px) 90vw, (max-width: 1060px) 45vw, 320px",
}: {
  name: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={"/images/" + name + ".webp"}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      className="photo"
    />
  );
}
export function Logo() {
  return (
    <a href="#home" aria-label="InvestoXpert home">
      <Image src="/logo.svg" alt="InvestoXpert" width={143} height={60} />
    </a>
  );
}
export function Heading({
  label,
  title,
  copy,
}: {
  label: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="heading">
      <span className="label">{label}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
export function Contact({
  children = "Contact Us",
}: {
  children?: React.ReactNode;
}) {
  return (
    <a className="button" href="#contact">
      {children}
      <ArrowRight size={15} />
    </a>
  );
}
