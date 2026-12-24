import { TeamMember } from "@/types/page-types";
import Image from "next/image";
import { FaUser } from "react-icons/fa";

export const MemberCard = ({ member }: { member: TeamMember }) => {
  const cardContent = (
    <div className="group flex flex-col items-center">
      {/* Photo Frame */}
      <div className="pixel-circle w-48 h-48 mb-6 bg-foreground/10 overflow-hidden relative flex items-center justify-center">
        {member.image ? (
          <Image
            src={member.image}
            alt={`${member.name} ${member.surname}`}
            fill
            sizes="192px"
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <FaUser
            className="w-20 h-20 text-foreground/40 transition-transform group-hover:scale-105"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Text Details */}
      <div className="text-center space-y-1">
        <p className="text-[10px] font-pixel text-hsd-accent uppercase tracking-tighter">
          {member.rank}
        </p>
        <h3 className="font-pixel text-lg md:text-xl text-foreground">
          {member.name} {member.surname}
        </h3>
        <div className="h-0.5 w-8 bg-foreground/20 mx-auto my-2"></div>
        <p className="text-[10px] font-pixel text-foreground/50 uppercase">
          {member.department}
        </p>
      </div>
    </div>
  );

  if (member.linkedin) {
    return (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} ${member.surname} LinkedIn`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-hsd-accent"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
};
