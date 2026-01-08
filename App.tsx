import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { LoginScreen } from './src/screens/LoginScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { ForgotPasswordScreen } from './src/screens/ForgotPasswordScreen';
import { useAuth } from './src/hooks/useAuth';
import { Bill } from './src/types';
import { initializeNotifications } from './src/services/notificationService';

type Screen = 'home' | 'detail';
type AuthScreen = 'login' | 'forgotPassword';

function App(): React.JSX.Element {
  const { user, loading, error, login, logout } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);

  // Initialize notifications when user logs in
  useEffect(() => {
    if (user) {
      initializeNotifications().catch(console.error);
    }
  }, [user]);

  const handleSelectBill = (bill: Bill) => {
    setSelectedBill(bill);
    setCurrentScreen('detail');
  };

  const handleBack = () => {
    setCurrentScreen('home');
    setSelectedBill(null);
  };

  const handleLogout = () => {
    logout();
    setCurrentScreen('home');
    setSelectedBill(null);
  };

  // Not logged in - show auth screens
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
        {authScreen === 'forgotPassword' ? (
          <ForgotPasswordScreen onBack={() => setAuthScreen('login')} />
        ) : (
          <LoginScreen
            onLogin={login}
            loading={loading}
            error={error}
            onForgotPassword={() => setAuthScreen('forgotPassword')}
          />
        )}
      </SafeAreaView>
    );
  }

  // Logged in - show app
  const renderScreen = () => {
    if (currentScreen === 'detail' && selectedBill) {
      return <DetailScreen bill={selectedBill} onBack={handleBack} />;
    }
    return (
      <HomeScreen
        onSelectBill={handleSelectBill}
        onLogout={handleLogout}
        userName={user.username}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
