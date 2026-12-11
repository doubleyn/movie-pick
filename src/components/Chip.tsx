type Props = {
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

const Chip = ({ selected = false, onClick, children }: Props) => {
  return (
    <li
      onClick={onClick}
      className={`px-3 py-1 rounded-full ${selected ? "bg-amber-400" : "bg-[#242938]"} ${selected ? "text-gray-800" : "text-gray-400"} ${selected && "font-medium"} ${onClick && "cursor-pointer"} transition duration-200`}
    >
      {children}
    </li>
  );
};

export default Chip;
