import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { auth } from "../firebaseAuth";
import { signInWithEmailAndPassword } from "firebase/auth";

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

export default function Login({
  navigation,
}: Readonly<{ navigation: LoginScreenNavigationProp }>) {
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });
  const handleLogin = async () => {
    signInWithEmailAndPassword(auth, login.email, login.password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <View>
      <Text>Login</Text>
      <TextInput
        placeholder="Email"
        value={login.email}
        onChangeText={(email) => setLogin({ ...login, email })}
      />
      <TextInput
        placeholder="Password"
        value={login.password}
        onChangeText={(password) => setLogin({ ...login, password })}
        secureTextEntry
      />
      <Button title="Login" onPress={handleLogin} />
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate("Register")}
      />
    </View>
  );
}
