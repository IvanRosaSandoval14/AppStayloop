import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
// Importa los iconos (asegúrate de que react-native-vector-icons esté instalado)
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; 

// Importa tu función de login (AJUSTA LA RUTA si es necesario)
import { loginUser } from './api'; 

const LoginScreen = ({ navigation }) => {
  // 🚨 CAMBIO CLAVE: Usamos 'email' en lugar de 'name'
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Debes ingresar tu correo electrónico y contraseña.');
      return;
    }

    setLoading(true);
    try {
      // 🚨 CAMBIO CLAVE: Enviamos el email a la API
      const response = await loginUser(email, password);
      
      console.log('Login Exitoso. Token:', response.token);
      // Aquí deberías guardar el token antes de navegar
      navigation.navigate('Home'); 

    } catch (error) {
      Alert.alert('Fallo al iniciar sesión', error.message);
    } finally {
      setLoading(false);
    }
  };
  
  const handleRegister = () => {
      Alert.alert('Registro', 'Navegar a la pantalla de Registro');
      // navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.header}>
            <Text style={styles.welcomeText}>¡Bienvenido!</Text>
            <Text style={styles.subtitleText}>Ingresa tus credenciales para continuar.</Text>
        </View>

        {/* Campo de Correo Electrónico */}
        <View style={styles.inputContainer}>
            {/* 🚨 CAMBIO CLAVE: Icono de Email */}
            <Icon name="email-outline" size={24} color="#666" style={styles.icon} />
            <TextInput
                style={styles.input}
                placeholder="Correo Electrónico" // 🚨 CAMBIO CLAVE: Placeholder
                placeholderTextColor="#999"
                value={email} // 🚨 Usamos 'email'
                onChangeText={setEmail} // 🚨 Usamos 'setEmail'
                autoCapitalize="none"
                keyboardType="email-address" // Optimización para email
                editable={!loading}
            />
        </View>

        {/* Campo de Contraseña */}
        <View style={styles.inputContainer}>
            <Icon name="lock-outline" size={24} color="#666" style={styles.icon} />
            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!loading}
            />
        </View>
        
        {/* Botón de Login Principal */}
        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.loginButtonText}>
            {loading ? 'Cargando...' : 'Iniciar Sesión'}
          </Text>
        </TouchableOpacity>

        {/* Opción de Registro */}
        <View style={styles.footer}>
            <Text style={styles.footerText}>¿No tienes una cuenta?</Text>
            <TouchableOpacity onPress={handleRegister} disabled={loading}>
                <Text style={styles.registerLinkText}> Regístrate aquí</Text>
            </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// ... (El resto de los estilos se mantienen) ...

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#10b981', 
    borderRadius: 10,
    paddingVertical: 15,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginButtonDisabled: {
    backgroundColor: '#a7f3d0', 
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
  },
  registerLinkText: {
    fontSize: 14,
    color: '#007bff', 
    fontWeight: '600',
  },
});

export default LoginScreen;