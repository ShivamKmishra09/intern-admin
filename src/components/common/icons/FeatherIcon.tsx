import * as icons from "react-feather";

export type IconName = keyof typeof icons;

export type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export function FeatherIcon({
  name,
  size = 16,
  className,
  ...rest
}: IconProps) {
  const IconComponent = icons[name];
  return <IconComponent {...rest} size={size} className={className} />;
}
