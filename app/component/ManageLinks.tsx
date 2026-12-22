import Link from "next/link";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";

/** The Update and Remove buttons beside each item a person owns. */
export default function ManageLinks({
  updateHref,
  removeHref,
}: {
  updateHref?: string;
  removeHref: string;
}) {
  return (
    <div>
      {updateHref && (
        <div className="function_button">
          <Link href={updateHref} className="button primary function">
            <Icon icon={faPen} />
            <span>Update</span>
          </Link>
        </div>
      )}
      <div className="function_button">
        <Link href={removeHref} className="button warning function">
          <Icon icon={faTrash} />
          <span>Remove</span>
        </Link>
      </div>
    </div>
  );
}
