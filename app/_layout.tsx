import { Stack } from "expo-router";
import { MD3LightTheme, Provider as PaperProvider } from "react-native-paper";

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#6367FF",
    secondary: "#8494FF",
    background: "#C9BEFF",
    surface: "#FFDBFD",
  },
};

export default function Layout() {
  return (
    <PaperProvider theme={theme}>
      <Stack />
    </PaperProvider>
  );
}