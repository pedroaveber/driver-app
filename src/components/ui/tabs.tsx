import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts, radius } from "@/styles/theme";

type TabItem<T extends string> = {
  value: T;
  label: string;
};

type TabsProps<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  items: TabItem<T>[];
};

export function Tabs<T extends string>({
  value,
  onChange,
  items,
}: TabsProps<T>) {
  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = item.value === value;

        return (
          <Pressable
            key={item.value}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onChange(item.value)}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.input,
    padding: 8,
    gap: 8,
    alignItems: "center",
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  tabActive: {
    backgroundColor: colors.secondary,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 3.5,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.foreground,
    fontFamily: fonts.secondary,
  },
  labelActive: {
    color: colors.secondaryForeground,
  },
});
