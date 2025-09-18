import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Keyboard, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

type AuthPageProps = {
  onAuthSuccess: () => void;
};

const AuthPage = ({ onAuthSuccess }: AuthPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (email === 'test@example.com' && password === 'password') {
        onAuthSuccess();
      } else {
        throw new Error('Invalid credentials. Use demo credentials.');
      }
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    setLoading(true);
    setError(null);
    if (!email || !password || !firstName || !lastName) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, just simulate success
      onAuthSuccess();
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFormMode = () => {
    setIsSignUp(!isSignUp);
    setError(null);
  };

  const handleBackgroundPress = () => {
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Gradient Background */}
      <LinearGradient
        colors={['#007AFF', '#5856D6', '#AF52DE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Liquid Blobs */}
      <View style={styles.liquidBackground}>
        <View style={[styles.liquidBlob, styles.liquidBlob1]} />
        <View style={[styles.liquidBlob, styles.liquidBlob2]} />
        <View style={[styles.liquidBlob, styles.liquidBlob3]} />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          <BlurView intensity={90} tint="light" style={StyleSheet.absoluteFill} />

          {/* Glass Effect Overlay */}
          <View style={styles.glassEffect} />

          <View style={[styles.formContent, isKeyboardVisible && styles.formContentKeyboard]}>
            <View style={styles.logoContainer}>
              <Ionicons name="lock-closed" size={32} color="#007AFF" />
              <Text style={styles.title}>
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </Text>
              <Text style={styles.subtitle}>
                {isSignUp ? 'Join our community today' : 'Sign in to continue'}
              </Text>
            </View>

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon="email" color="#007AFF" />}
              mode="outlined"
              outlineColor="rgba(0, 122, 255, 0.3)"
              activeOutlineColor="#007AFF"
              theme={{
                colors: {
                  text: '#000',
                  placeholder: 'rgba(0,0,0,0.5)',
                  background: 'rgba(255, 255, 255, 0.8)',
                },
                roundness: 12,
              }}
            />

            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              style={styles.input}
              left={<TextInput.Icon icon="lock" color="#007AFF" />}
              mode="outlined"
              outlineColor="rgba(0, 122, 255, 0.3)"
              activeOutlineColor="#007AFF"
              theme={{
                colors: {
                  text: '#000',
                  placeholder: 'rgba(0,0,0,0.5)',
                  background: 'rgba(255, 255, 255, 0.8)',
                },
                roundness: 12,
              }}
            />

            {isSignUp && (
              <>
                <View style={styles.nameRow}>
                  <TextInput
                    label="First Name"
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="First name"
                    style={[styles.input, styles.halfInput]}
                    mode="outlined"
                    outlineColor="rgba(0, 122, 255, 0.3)"
                    activeOutlineColor="#007AFF"
                    theme={{
                      colors: {
                        text: '#000',
                        placeholder: 'rgba(0,0,0,0.5)',
                        background: 'rgba(255, 255, 255, 0.8)',
                      },
                      roundness: 12,
                    }}
                  />
                  <TextInput
                    label="Last Name"
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Last name"
                    style={[styles.input, styles.halfInput]}
                    mode="outlined"
                    outlineColor="rgba(0, 122, 255, 0.3)"
                    activeOutlineColor="#007AFF"
                    theme={{
                      colors: {
                        text: '#000',
                        placeholder: 'rgba(0,0,0,0.5)',
                        background: 'rgba(255, 255, 255, 0.8)',
                      },
                      roundness: 12,
                    }}
                  />
                </View>
              </>
            )}

            {error && (
              <View style={styles.errorContainer}>
                <Ionicons name="warning" size={16} color="#FF3B30" />
                <Text style={styles.errorText}>
                  {error}
                </Text>
              </View>
            )}

            <Button
              mode="contained"
              onPress={isSignUp ? handleSignup : handleLogin}
              loading={loading}
              disabled={loading}
              style={styles.primaryButton}
              labelStyle={styles.buttonLabel}
              icon={isSignUp ? "account-plus" : "login"}
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>

            <Button
              mode="text"
              onPress={toggleFormMode}
              style={styles.toggleButton}
              labelStyle={styles.toggleButtonLabel}
              disabled={loading}
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </Button>

            {!isKeyboardVisible && (
              <View style={styles.demoSection}>
                <Text style={styles.demoTitle}>Demo Credentials</Text>
                <View style={styles.demoCredentials}>
                  <Text style={styles.demoText}>Email: test@example.com</Text>
                  <Text style={styles.demoText}>Password: password</Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Invisible touchable area for dismissing keyboard */}
      {isKeyboardVisible && (
        <TouchableOpacity 
          style={styles.dismissArea} 
          onPress={handleBackgroundPress}
          activeOpacity={1}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  dismissArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  liquidBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liquidBlob: {
    position: 'absolute',
    opacity: 0.5,
    borderRadius: 150,
  },
  liquidBlob1: {
    width: 200,
    height: 200,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    top: '20%',
    left: '10%',
  },
  liquidBlob2: {
    width: 300,
    height: 300,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    top: '50%',
    right: '15%',
  },
  liquidBlob3: {
    width: 250,
    height: 250,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    bottom: '10%',
    left: '20%',
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  glassEffect: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  formContent: {
    padding: 24,
  },
  formContentKeyboard: {
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    textAlign: 'center',
    color: '#000',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 5,
  },
  subtitle: {
    textAlign: 'center',
    color: 'rgba(0,0,0,0.6)',
    fontSize: 16,
    fontWeight: '400',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  halfInput: {
    flex: 1,
    marginHorizontal: 4,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#FF3B30',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  primaryButton: {
    marginBottom: 16,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 8,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  toggleButton: {
    marginBottom: 20,
  },
  toggleButtonLabel: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  demoSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  demoTitle: {
    textAlign: 'center',
    color: 'rgba(0,0,0,0.6)',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  demoCredentials: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    padding: 12,
    borderRadius: 12,
  },
  demoText: {
    textAlign: 'center',
    color: '#007AFF',
    fontSize: 13,
    marginBottom: 4,
  },
});

export default AuthPage;