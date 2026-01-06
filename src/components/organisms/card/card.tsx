import { Icon } from "@phosphor-icons/react";
import {
  forwardRef,
  ComponentProps,
} from "react";

export interface CardProps
  extends Omit<ComponentProps<"div">, "className" | "children"> {
  title: string;
  description: string;
  Icon: Icon;
  route: string;
  activeColor: string;
}

function getColor(activeColor: string) {
  switch (activeColor) {
    case "red":
      return "text-red-500";
    case "orange":
      return "text-orange-500";
    case "green":
      return "text-green-500";
    case "yellow":
      return "text-yellow-500";
    case "blue":
      return "text-blue-500";
    case "black":
      return "text-black";
    default:
      return "text-white";
  }
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, description, Icon, route, activeColor, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className="bg-gray-100 rounded-md shadow p-4 relative overflow-hidden h-full"
        {...rest}
      >
        <div>
          <span className="absolute right-3 bottom-3 flex items-center justify-center rounded-md">
            <Icon className={`h-24 w-24 ${getColor(activeColor)}`} aria-hidden="true" />
          </span>
        </div>
        <div className="min-h-28 flex flex-col h-full">
          <h3 className="text-2xl text-black font-bold">{title}</h3>
          <p className="mt-2 text-base text-gray-400 flex-1">{description}</p>
        </div>
      </div>
    );
  }
);

export default Card;
