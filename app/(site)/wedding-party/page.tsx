import type { WeddingParty } from "../../../data/weddingParty";
import { BRIDESMAIDS, GROOMSMEN } from "../../../data/weddingParty";
import { Avatar } from "../../components";
import FloralFrame from "../rsvp/_components/FloralFrame";

function PartySection({
  title,
  members,
}: {
  title: string;
  members: WeddingParty[];
}) {
  return (
    <div className="space-y-4">
      <h2 className="flex flex-col items-center text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        {members.map((member) => (
          <div
            key={member.name}
            className="flex flex-col items-center gap-3 text-center"
          >
            <Avatar name={member.name} src={member.src} size="md" />
            <span className="text-base text-stone-900">{member.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WeddingPartyPage() {
  return (
    <>
      <FloralFrame
        imgSrc="/images/Watercolor-Floral-Frame.webp"
        variant="banded"
      />
      <section className="flex flex-col items-center mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          WEDDING PARTY
        </h1>
        <div className="space-y-10 pt-8">
          <PartySection title="Bridesmaids" members={BRIDESMAIDS} />
          <PartySection title="Groomsmen" members={GROOMSMEN} />
        </div>
      </section>
    </>
  );
}
