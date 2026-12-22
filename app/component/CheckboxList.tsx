import type { Person } from "@/types";

/** A scrolling multi-select. Checked ids are submitted under `name`. */
export default function CheckboxList({
  name,
  legend,
  options,
}: {
  name: string;
  legend: string;
  options: Person[];
}) {
  return (
    <div className="dropdownGroup" role="group" aria-labelledby={`${name}-label`}>
      <div className="dropdownHeader" id={`${name}-label`}>
        {legend}
      </div>
      <div className="dropdown-menu">
        {options.map((option) => (
          <label key={option.id} className="dropdown-item">
            <input type="checkbox" name={name} value={option.id} />
            {option.name}
          </label>
        ))}
      </div>
    </div>
  );
}
