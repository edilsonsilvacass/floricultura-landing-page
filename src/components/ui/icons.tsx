import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({
  children,
  className = "h-5 w-5",
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
      <path d="M3 3h2l2.6 12.4a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 6 6 18" />
      <path d="M6 6l12 12" />
    </IconBase>
  );
}

export function FlowerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 6a3 3 0 1 1 3-3c0 1.66-1.34 3-3 3Z" />
      <path d="M12 18a3 3 0 1 0 3 3c0-1.66-1.34-3-3-3Z" />
      <path d="M6 9a3 3 0 1 1 0-6c0 1.66.67 3 3 3Z" />
      <path d="M18 9a3 3 0 1 0 0-6c0 1.66-.67 3-3 3Z" />
      <path d="M6 15a3 3 0 1 0 0 6c0-1.66.67-3 3-3Z" />
      <path d="M18 15a3 3 0 1 1 0 6c0-1.66-.67-3-3-3Z" />
    </IconBase>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
    </IconBase>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </IconBase>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 20c8 0 16-4 16-14-10 0-16 6-16 14Z" />
      <path d="M9 15c2-3 4-5 7-7" />
    </IconBase>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </IconBase>
  );
}

export function BoxIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M21 8.5v7a2 2 0 0 1-1.1 1.8l-7 3.4a2 2 0 0 1-1.8 0l-7-3.4A2 2 0 0 1 3 15.5v-7a2 2 0 0 1 1.1-1.8l7-3.4a2 2 0 0 1 1.8 0l7 3.4A2 2 0 0 1 21 8.5Z" />
      <path d="M3.3 7.2 12 12l8.7-4.8" />
      <path d="M12 22V12" />
    </IconBase>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 20.5C6.5 16.5 3 13 3 9.3 3 6.9 4.9 5 7.3 5c1.8 0 3.4.9 4.7 2.6C13.3 5.9 14.9 5 16.7 5 19.1 5 21 6.9 21 9.3c0 3.7-3.5 7.2-9 11.2Z" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.5 12.5 9.5 17.5 19.5 7" />
    </IconBase>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s-7-5.3-7-11a7 7 0 0 1 14 0c0 5.7-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconBase>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 4h4l1.5 5L7 10.5a13 13 0 0 0 6.5 6.5L15 15l5 1.5v4a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 2 6.2 2 2 0 0 1 4 4Z" />
    </IconBase>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </IconBase>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6v4h3v8h4v-8h3l.5-4H13V6.8c0-.5.3-.8.8-.8H15V3Z" />
    </IconBase>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
      <path d="M9 8.5c.5 0 1-.5 1.2-1 .2-.3.2-.7 0-.9-.2-.3-.6-1-.8-1-.2 0-1-.1-1.4.2-.5.4-.7 1.7.3 3 1 1.4 1.8 1.8 2.7 2.3 1 .5 1.6.6 2 .5.4-.1 1.3-.7 1.4-1.2.2-.5.2-.8 0-.9-.1-.1-.3-.2-.6-.4-.3-.1-1.4-.7-1.6-.7-.2 0-.4 0-.5.3-.2.4-.7 1-.8 1-.2.1-.4.1-.6 0-.3-.2-.9-.5-1.4-1-.5-.5-.9-1-1-1.1-.2-.2-.3-.2-.4-.1Z" />
    </IconBase>
  );
}
