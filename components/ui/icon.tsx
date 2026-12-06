import { Lineicons, type LineiconsProps } from "@lineiconshq/react-lineicons";

// Outlined Lineicons only. Decorative by default; pass aria-label to make an icon meaningful.
// Usage: import { CheckOutlined } from "@lineiconshq/free-icons"; <Icon icon={CheckOutlined} />
export function Icon({ size = 24, ...props }: LineiconsProps) {
  const labelled = Boolean(props["aria-label"]);
  return (
    <Lineicons
      size={size}
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable="false"
      {...props}
    />
  );
}
