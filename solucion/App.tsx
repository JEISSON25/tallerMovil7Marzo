import React from 'react';
import { useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet }
  from 'react-native';
const LoginScreen = () => {
  const [login, setLogin] = useState({
    email: '',
    password: ''
  });

  const handleChange = (name, value) => {
    setLogin({
      ...login,
      [name]: value
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput style={styles.input} placeholder="Correo Electrónico" value={login.email} onChangeText={(value) => handleChange('email', value)} />
      <TextInput style={styles.input} placeholder="Contraseña" value={login.password} onChangeText={(value) => handleChange('password', value)} secureTextEntry />
      <Button title="Ingresar" onPress={() => {}} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
});
export default LoginScreen;