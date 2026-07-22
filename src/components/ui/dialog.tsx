import type { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fonts, radius } from "@/styles/theme";

type DialogAction = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
};

type DialogProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  actions: DialogAction[];
};

export function Dialog({
  visible,
  onClose,
  title,
  subtitle,
  children,
  actions,
}: DialogProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.content} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
          {children ? <View style={styles.body}>{children}</View> : null}
          <View style={styles.actions}>
            {actions.map((action) => (
              <Button
                key={action.label}
                label={action.label}
                variant={action.variant}
                disabled={action.disabled}
                onPress={action.onPress}
              />
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  content: {
    backgroundColor: colors.card,
    borderRadius: radius.l,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 8.75,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  header: {
    gap: 8,
    padding: 40,
    paddingBottom: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    color: colors.foreground,
    fontFamily: fonts.primary,
    textAlign: "center",
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.mutedForeground,
    fontFamily: fonts.secondary,
    textAlign: "center",
    lineHeight: 20,
  },
  body: {
    gap: 6,
    paddingHorizontal: 40,
    paddingBottom: 16,
  },
  actions: {
    gap: 8,
    padding: 40,
    paddingTop: 8,
  },
});
