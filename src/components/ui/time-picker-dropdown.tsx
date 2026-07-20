import { ScrollArea } from "@radix-ui/react-scroll-area";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./select";

export default function TimePickerDropdown({
  value = "10:00",
  onChange,
}: {
  value: string;
  onChange: (x: string) => void;
}) {
  return (
    <div className="flex col-span-3">
      <div className="w-full">
        <Select
          defaultValue={value!}
          onValueChange={(e) => {
            onChange(e);
          }}
        >
          <SelectTrigger className="font-normal focus:ring-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <ScrollArea className="h-[15rem]">
              {Array.from({ length: 96 }).map((_, i) => {
                const hour = Math.floor(i / 4)
                  .toString()
                  .padStart(2, "0");
                const minute = ((i % 4) * 15).toString().padStart(2, "0");
                return (
                  <SelectItem key={i} value={`${hour}:${minute}`}>
                    {hour}:{minute}
                  </SelectItem>
                );
              })}
            </ScrollArea>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
