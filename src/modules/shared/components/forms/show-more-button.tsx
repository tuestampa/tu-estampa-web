import { LuChevronDown, LuChevronUp } from "react-icons/lu";

export interface ShowMoreButtonProps {
  expanded: boolean;
  onToggle: () => void;
}

const ShowMoreButton = ({ expanded, onToggle }: ShowMoreButtonProps) => {
  return (
    <button
      className="mt-3 flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      onClick={onToggle}
    >
      {expanded ? (
        <>
          <LuChevronUp className="h-3.5 w-3.5" />
          Mostrar menos
        </>
      ) : (
        <>
          <LuChevronDown className="h-3.5 w-3.5" />
          Mostrar más
        </>
      )}
    </button>
  );
};

export default ShowMoreButton;
