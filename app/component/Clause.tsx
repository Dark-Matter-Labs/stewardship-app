import type { Person } from "@/types";
import Avatar from "./Avatar";

function Holders({
  people,
  className,
  imageClassName,
}: {
  people: Person[];
  className: string;
  imageClassName: string;
}) {
  return (
    <div className={className}>
      {people.map(({ id, image }) => (
        <Avatar key={id} size={30} className={imageClassName} alt="" src={image} />
      ))}
    </div>
  );
}

/** A relationship card: right holders linked to responsibility holders. */
export default function Clause({
  name,
  rightHolders = [],
  responsibilityHolders = [],
}: {
  name: string;
  rightHolders?: Person[];
  responsibilityHolders?: Person[];
}) {
  return (
    <div className="clause">
      <div className="clause_background">
        <div className="relationship_link">
          <Holders
            people={rightHolders}
            className="actants"
            imageClassName="clause_actant_img"
          />
          <Holders
            people={responsibilityHolders}
            className="agents"
            imageClassName="clause_agent_img"
          />
        </div>
      </div>
      <div className="clause_caption">{name}</div>
    </div>
  );
}
