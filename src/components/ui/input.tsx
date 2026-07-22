import { TextInput, type TextInputProps } from "react-native";

import { colors, theme } from "@/styles/theme";

type InputProps = TextInputProps & {
  disabled?: boolean;
};

export function Input({
  disabled,
  editable,
  style,
  placeholderTextColor = colors.mutedForeground,
  ...props
}: InputProps) {
  const isEditable = editable ?? !disabled;

  return (
    <TextInput
      {...props}
      editable={isEditable}
      placeholderTextColor={placeholderTextColor}
      style={[theme.input, !isEditable && theme.inputDisabled, style]}
    />
  );
}
