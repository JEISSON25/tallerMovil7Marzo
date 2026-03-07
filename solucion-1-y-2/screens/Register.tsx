import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { auth } from "../firebaseAuth";

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
};

type RegisterScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Register"
>;

export default function Register({
  navigation,
}: Readonly<{ navigation: RegisterScreenNavigationProp }>) {
  const [register, setRegister] = useState({
    email: "",
    password: "",
  });
  const handleRegister = async () => {
    createUserWithEmailAndPassword(auth, register.email, register.password)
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
      <Text>Register</Text>
      <TextInput
        placeholder="Email"
        value={register.email}
        onChangeText={(email) => setRegister({ ...register, email })}
      />
      <TextInput
        placeholder="Password"
        value={register.password}
        onChangeText={(password) => setRegister({ ...register, password })}
        secureTextEntry
      />
      <Button title="Register" onPress={handleRegister} />
      <Button
        title="Go to Login"
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
}
