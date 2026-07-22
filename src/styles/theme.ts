import { StyleSheet } from "react-native";

/**
 * Halo design tokens from design/design.pen (App Atual · Halo / node kwxwk).
 * Maps to Pencil variables with the `-2` suffix (Light mode).
 */
export const colors = {
  background: "#FFFFFF",
  accent: "#F5F5F5",
  foreground: "#2A2933",
  mutedForeground: "#616167",
  border: "#C5C5CB",
  input: "#C5C5CB",
  card: "#FFFFFF",
  primary: "#16A34A",
  primaryForeground: "#FFFFFF",
  secondary: "#D9D9DB",
  secondaryForeground: "#2A2933",
  destructive: "#CC3314",
  destructiveForeground: "#FFFFFF",
  overlay: "#11111199",
  error: "#590F00",
  white: "#FFFFFF",

  // Aliases used across the app
  surface: "#FFFFFF",
  text: "#2A2933",
  textMuted: "#616167",
  danger: "#CC3314",
  dangerDark: "#CC3314",
  primaryDark: "#15803D",
};

export const radius = {
  xs: 6,
  m: 24,
  l: 40,
  pill: 999,
};

export const fonts = {
  primary: "System",
  secondary: "System",
};

export const theme = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.foreground,
    fontFamily: fonts.primary,
  },
  screenHeading: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.foreground,
    fontFamily: fonts.primary,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.mutedForeground,
    fontFamily: fonts.secondary,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 0,
  },
  contentGap: {
    gap: 24,
  },
  titleBlock: {
    gap: 8,
    marginBottom: 0,
  },
  elapsedDuration: {
    fontSize: 40,
    fontWeight: "700",
    color: colors.primary,
    fontFamily: fonts.primary,
    fontVariant: ["tabular-nums"],
    letterSpacing: 1,
    textAlign: "center",
  },
  elapsedDurationLabel: {
    fontSize: 13,
    fontWeight: "400",
    color: colors.mutedForeground,
    fontFamily: fonts.secondary,
    textAlign: "center",
  },
  timerBlock: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.l,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
    // soft outer shadow from design system Card
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 8.75,
    shadowOffset: { width: 0, height: 10 },
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.foreground,
    fontFamily: fonts.primary,
  },
  cardText: {
    fontSize: 13,
    fontWeight: "400",
    color: colors.mutedForeground,
    fontFamily: fonts.secondary,
    lineHeight: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.foreground,
    fontFamily: fonts.secondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 24,
    paddingVertical: 18,
    fontSize: 14,
    fontWeight: "400",
    color: colors.foreground,
    fontFamily: fonts.secondary,
  },
  inputDisabled: {
    opacity: 0.6,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.primaryForeground,
    fontSize: 14,
    fontWeight: "500",
    fontFamily: fonts.primary,
    textAlign: "center",
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
    borderWidth: 0,
  },
  buttonSecondaryText: {
    color: colors.secondaryForeground,
  },
  buttonDanger: {
    backgroundColor: colors.destructive,
  },
  buttonDangerText: {
    color: colors.destructiveForeground,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    fontFamily: fonts.secondary,
    marginTop: 8,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.foreground,
    fontFamily: fonts.primary,
  },
  stepIndicator: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingTop: 8,
    marginBottom: 0,
    gap: 8,
  },
  stepItem: {
    flex: 1,
    alignItems: "center",
    gap: 8,
  },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotActive: {
    backgroundColor: colors.primary,
  },
  stepDotText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.mutedForeground,
    fontFamily: fonts.primary,
  },
  stepDotTextActive: {
    color: colors.primaryForeground,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.mutedForeground,
    fontFamily: fonts.secondary,
    textAlign: "center",
  },
  stepLabelActive: {
    color: colors.primary,
    fontWeight: "700",
  },
});
