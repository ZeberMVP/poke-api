import { getTypeBadgeClasses } from "@/utils/pokemonStyles";

interface TypeBadgeProps {
  type: {
    type: {
      name: string;
    };
  };
  size?: "sm" | "md" | "lg";
}

const TypeBadge = ({ type, size = "md" }: TypeBadgeProps) => {
  const typeName = type.type.name;
  const displayTypeName = typeName.charAt(0).toUpperCase() + typeName.slice(1);
  const typeBadgeClasses = getTypeBadgeClasses([type]);

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  return (
    <span
      className={`rounded-full font-medium text-white ${typeBadgeClasses} ${sizeClasses[size]}`}
    >
      {displayTypeName}
    </span>
  );
};

export default TypeBadge;
