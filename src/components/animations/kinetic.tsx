import { KineticText } from "./kinetic-text";

/** Si el contenido es texto plano lo anima palabra por palabra; si no, lo deja igual. */
export function Kinetic({
  children,
  immediate,
  keywords,
  wordClassName,
}: {
  children: React.ReactNode;
  immediate?: boolean;
  keywords?: string[];
  wordClassName?: string;
}) {
  if (typeof children === "string") {
    return <KineticText text={children} immediate={immediate} keywords={keywords} wordClassName={wordClassName} />;
  }
  return <>{children}</>;
}
