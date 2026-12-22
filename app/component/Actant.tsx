import styles from "./Actant.module.css";
import Avatar from "./Avatar";

export default function Actant({
  name,
  image,
  agentImage,
}: {
  name: string;
  image: string | null;
  agentImage?: string | null;
}) {
  return (
    <div className={styles.actant}>
      <span className="actant_wall_item">
        <Avatar
          size={100}
          className={styles.actant_img}
          alt={`actant image of ${name}`}
          src={image}
        />{" "}
        {agentImage && (
          <Avatar
            size={30}
            className={styles.agent_img}
            alt={`agent image of ${name}`}
            src={agentImage}
          />
        )}
        <div className="actant_caption">{name}</div>
      </span>
    </div>
  );
}
