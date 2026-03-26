import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, Radius } from '../theme';
import { supabase } from '../lib/supabase';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: Props) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        Alert.alert('Sucesso', 'Conta criada! Verifique seu e-mail.');
        return;
      }
      navigation.replace('Main');
    } catch (err: any) {
      Alert.alert('Erro', err.message || 'Algo deu errado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Logo */}
        <View style={styles.logoArea}>
          <Text style={styles.logoZ}>Z</Text>
          <Text style={styles.logoText}>AGGA</Text>
        </View>

        <Text style={styles.subtitle}>
          {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta grátis'}
        </Text>

        {/* Social Buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={[styles.socialIcon, { color: '#1877F2' }]}>f</Text>
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Inputs */}
        <View style={styles.form}>
          <TextInput
            style={[styles.input, focusedField === 'email' && styles.inputFocused]}
            placeholder="E-mail"
            placeholderTextColor={Colors.textDark}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
          />
          <TextInput
            style={[styles.input, focusedField === 'password' && styles.inputFocused]}
            placeholder="Senha"
            placeholderTextColor={Colors.textDark}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
          />
        </View>

        {isLogin && (
          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Esqueceu a senha?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? 'Aguarde...' : isLogin ? 'Entrar' : 'Criar Conta'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.toggleBtn}>
          <Text style={styles.toggleText}>
            {isLogin ? 'Não tem conta? ' : 'Já tem conta? '}
            <Text style={styles.toggleLink}>{isLogin ? 'Registre-se' : 'Entrar'}</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgBlack },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  logoArea: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: Spacing.sm },
  logoZ: {
    fontSize: 56,
    fontWeight: '900',
    color: Colors.neonGreen,
    textShadowColor: Colors.neonGreen,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
    lineHeight: 62,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textWhite,
    marginBottom: 6,
    letterSpacing: 4,
  },
  subtitle: { fontSize: 16, color: Colors.textGray, marginBottom: Spacing.md },
  socialRow: { flexDirection: 'row', gap: Spacing.md, width: '100%' },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    paddingVertical: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.borderGray,
  },
  socialIcon: { fontSize: 18, fontWeight: '800', color: Colors.textWhite },
  socialText: { fontSize: 14, color: Colors.textWhite, fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', width: '100%', gap: Spacing.sm },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.borderGray },
  dividerText: { color: Colors.textDark, fontSize: 13 },
  form: { width: '100%', gap: Spacing.sm },
  input: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    color: Colors.textWhite,
    fontSize: 15,
    borderWidth: 1.5,
    borderColor: Colors.borderGray,
  },
  inputFocused: {
    borderColor: Colors.neonGreen,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  forgotBtn: { alignSelf: 'flex-end' },
  forgotText: { color: Colors.neonGreen, fontSize: 13 },
  button: {
    width: '100%',
    height: 54,
    backgroundColor: Colors.neonGreen,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 14,
    elevation: 8,
  },
  buttonText: { color: Colors.bgBlack, fontSize: 16, fontWeight: '800' },
  toggleBtn: { marginTop: Spacing.sm },
  toggleText: { color: Colors.textGray, fontSize: 14 },
  toggleLink: { color: Colors.neonGreen, fontWeight: '700' },
});
