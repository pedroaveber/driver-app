import {
  ActivityIndicator,
  Pressable,
  Text,
  type PressableProps,
} from "react-native";

import { colors, theme } from "@/styles/theme";

type ButtonVariant = "primary" | "secondary" | "danger";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  loading?: boolean;
  variant?: ButtonVariant;
};

export function Button({
  label,
  loading = false,
  variant = "primary",
  disabled,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const spinnerColor =
    variant === "secondary"
      ? colors.secondaryForeground
      : colors.primaryForeground;

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      style={[
        theme.button,
        variant === "secondary" && theme.buttonSecondary,
        variant === "danger" && theme.buttonDanger,
        isDisabled && theme.buttonDisabled,
        typeof style === "function" ? undefined : style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <Text
          style={[
            theme.buttonText,
            variant === "secondary" && theme.buttonSecondaryText,
            variant === "danger" && theme.buttonDangerText,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}
