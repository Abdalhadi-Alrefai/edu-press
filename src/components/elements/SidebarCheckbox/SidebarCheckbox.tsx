interface SidebarCheckboxProps {
  id: string;
  label: string;
  count: number;
  number?: number;
  starsRate?: number | null;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  hidden?: boolean;
  disabled?: boolean;
}
const SidebarCheckbox = ({
  id,
  label,
  count,
  number,
  starsRate = null,
  checked,
  onChange,
  hidden = false,
  disabled = false,
}: SidebarCheckboxProps) => {
  const renderStars = () => {
    if (starsRate == null) return null;
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <i
          key={i}
          className="fa-solid fa-star"
          style={{ color: i < starsRate ? "#F4BF08" : "#a2a8b4" }}
        ></i>
      );
    }
    return <div className="stars flex gap-1 mt-1">{stars}</div>;
  };

  return (
    <div className="cat flex justify-between items-start my-2">
      <div className="inp-checkbox flex flex-row-reverse justify-end gap-2 items-start">
        <label
          htmlFor={id}
          className={`cursor-pointer text-sm leading-tight ${
            checked ? "font-semibold" : ""
          } ${hidden ? "cursor-default" : ""}`}
        >
          {label}
          {renderStars()}
        </label>
        {!hidden && (
          <input
            type="checkbox"
            id={id}
            className="accent-gray mt-1"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
          />
        )}
      </div>
      <span className="text-sm text-gray-500">{count || number}</span>
    </div>
  );
};

export default SidebarCheckbox;
