import { Stack } from "expo-router/stack";

export default function RootLayout() {
  return (
    <Stack>
        <Stack.Screen name="index" options={{
            title:'INDEX',
            headerTitleAlign:'center',
            headerTitleStyle:{color:'white'},
            headerStyle:{backgroundColor:'black'},
            }}/>
        <Stack.Screen name="about" options={{title:'ABOUT'}}/>
        <Stack.Screen name="contact" options={{title:'CONTACT'}}/>
    </Stack>
    );
}
