import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import styles from "../AppStyles";
import userData from "../data.json";


import {
  Appbar,
  Avatar,
  Card,
  Divider,
  FAB,
  Searchbar,
  Text,
  useTheme
} from "react-native-paper";


export default function App() {
  const theme = useTheme();
  const [searchVisible, setSearchVisible] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <Appbar.Header style={{ backgroundColor: theme.colors.secondary }}>
  <Appbar.Content
    title="User List"
    titleStyle={{ color: "white" }}
    style={{ flex: searchVisible ? 0 : 1 }}
  />

  {searchVisible && (
    <Searchbar
      placeholder="Search..."
      value={query}
      onChangeText={setQuery}
      style={{
        flex: 1,
        height: 40,
        marginRight: 5,
      }}
      inputStyle={{ fontSize: 14, textAlign: "center"}}
    />
  )}

  <Appbar.Action
    icon={searchVisible ? "close" : "magnify"}
    iconColor="white"
    onPress={() => {
      setSearchVisible(!searchVisible);
      if (searchVisible) setQuery("");
    }}
  />
</Appbar.Header>

      <Divider style={{ backgroundColor: "white" }} />

      <ScrollView
        style={[styles.screen, {backgroundColor: theme.colors.secondary}]}
        contentContainerStyle={styles.scrollContainer}
      >
        <View>
          
        </View>
        {userData.map((users, index) => (
          <Card key={index} mode="elevated" style={[styles.card, {backgroundColor: theme.colors.background}]} >
            <Card.Content style={styles.cardContent}>
              <Avatar.Image
                size={50}
                source={{ uri: users.photo_url }}
              />

              <View style={styles.textContainer}>
                <Text style={styles.boldText}>
                  {users.name}
                </Text>
                <Text variant="bodyMedium">
                  {users.email}
                </Text>
              </View>
            </Card.Content>
            <Divider />
          </Card>
        ))}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => console.log("Tambah User")}
      />
    </>
  );
}