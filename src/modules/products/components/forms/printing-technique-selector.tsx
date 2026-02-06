import RadioGroupButtonLabel from "@/modules/shared/components/forms/radio-group-button-label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/modules/shared/components/ui/popover";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/modules/shared/components/ui/radio-group";
import { InfoCircledIcon } from "@radix-ui/react-icons";

interface PrintingTechnique {
  id: string;
  name: string;
  description: string;
  minUnitsForPrinting: number;
}

interface PrintingTechniqueSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
  techniques: PrintingTechnique[];
}

export default function PrintingTechniqueSelector({
  value,
  onValueChange,
  techniques,
}: PrintingTechniqueSelectorProps) {
  return (
    <RadioGroup
      value={value}
      onValueChange={onValueChange}
      className="grid grid-cols-2 gap-3"
    >
      {techniques.map((item) => (
        <div key={item.id} className="flex items-center">
          <RadioGroupItem
            value={item.id}
            id={item.id}
            className="peer sr-only"
          />
          <RadioGroupButtonLabel htmlFor={item.id} className="justify-between">
            <span>{item.name}</span>
            <Popover>
              <PopoverTrigger>
                <InfoCircledIcon className="size-4" />
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="flex flex-col gap-2 text-sm">
                  <p>{item.description}</p>
                  <p className="font-semibold">
                    Mínimo de personalización: {item.minUnitsForPrinting}{" "}
                    unidades.
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          </RadioGroupButtonLabel>
        </div>
      ))}
    </RadioGroup>
  );
}
