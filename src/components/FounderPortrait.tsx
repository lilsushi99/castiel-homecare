import Image from "next/image";
import { UserRound } from "lucide-react";
export function FounderPortrait({
  name,
  photo,
}: {
  name: string;
  photo: string | null;
}) {
  return photo ? (
    <Image
      src={photo}
      alt={name}
      fill
      sizes="(max-width: 760px) 100vw, 580px"
    />
  ) : (
    <div className="founder-photo-placeholder">
      <UserRound size={62} strokeWidth={1} />
      <p>Founder photo [CONFIRM]</p>
      <small>Awaiting a verified portrait of {name}.</small>
    </div>
  );
}
