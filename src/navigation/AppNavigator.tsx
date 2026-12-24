import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BackHandler, StatusBar } from 'react-native';
import ChatScreen from '../screens/ChatScreen';
import HomeScreen, { Contact } from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ProfileScreen from '../screens/ProfileScreen';

export type RouteName =
  | 'Login'
  | 'Register'
  | 'ForgotPassword'
  | 'Home'
  | 'Chat'
  | 'Profile';

interface NavigationContextValue {
  currentRoute: RouteName;
  navigate: (route: RouteName) => void;
  replace: (route: RouteName) => void;
  goBack: () => void;
  canGoBack: boolean;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(
  undefined,
);

export const useAppNavigation = (): NavigationContextValue => {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useAppNavigation must be used within AppNavigator');
  }
  return ctx;
};

interface AppNavigatorProps {
  initialRoute?: RouteName;
}

const AppNavigator: React.FC<AppNavigatorProps> = ({
  initialRoute = 'Login',
}) => {
  const [stack, setStack] = useState<RouteName[]>([initialRoute]);
  const [userEmail, setUserEmail] = useState<string>('');
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState<string>('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const currentRoute = stack[stack.length - 1];
  const canGoBack = stack.length > 1;

  const navigate = useCallback((route: RouteName) => {
    setStack(prev =>
      prev[prev.length - 1] === route ? prev : [...prev, route],
    );
  }, []);

  const replace = useCallback((route: RouteName) => {
    setStack(prev => [...prev.slice(0, -1), route]);
  }, []);

  const resetTo = useCallback((route: RouteName) => {
    setStack([route]);
  }, []);

  const goBack = useCallback(() => {
    setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (canGoBack) {
          goBack();
          return true;
        }
        return false;
      },
    );
    return () => subscription.remove();
  }, [canGoBack, goBack]);

  const value = useMemo(
    () => ({
      currentRoute,
      navigate,
      replace,
      goBack,
      canGoBack,
    }),
    [currentRoute, navigate, replace, goBack, canGoBack],
  );

  const renderScreen = () => {
    switch (currentRoute) {
      case 'Chat':
        if (selectedContact) {
          return (
            <ChatScreen
              contact={selectedContact}
              userEmail={userEmail}
              onBack={() => (canGoBack ? goBack() : replace('Home'))}
            />
          );
        }
      // falls through to Home if no contact is selected
      case 'Home':
        return (
          <HomeScreen
            userEmail={userEmail}
            onSelectContact={contact => {
              setSelectedContact(contact);
              navigate('Chat');
            }}
            onLogout={() => {
              setUserEmail('');
              setSelectedContact(null);
              resetTo('Login');
            }}
          />
        );
      case 'Register':
        return (
          <RegisterScreen
            onRegisterSuccess={({ email }) => {
              setUserEmail(email);
              resetTo('Home');
            }}
            onNavigateToLogin={() =>
              canGoBack ? goBack() : replace('Login')
            }
          />
        );
      case 'ForgotPassword':
        return (
          <ForgotPasswordScreen
            initialEmail={forgotPasswordEmail}
            onResetSuccess={() => resetTo('Login')}
            onNavigateToLogin={() =>
              canGoBack ? goBack() : replace('Login')
            }
          />
        );
      case 'Profile':
        return (
          <ProfileScreen
            onBack={() => (canGoBack ? goBack() : replace('Home'))}
          />
        );
      case 'Login':
      default:
        return (
          <LoginScreen
            onLoginSuccess={({ email }: { email: string }) => {
              setUserEmail(email);
              resetTo('Home');
            }}
            onNavigateToSignUp={() => navigate('Register')}
            onForgotPassword={(email: string) => {
              setForgotPasswordEmail(email);
              navigate('ForgotPassword');
            }}
          />
        );
    }
  };
  StatusBar.setHidden(true);

  return (
    <NavigationContext.Provider value={value}>
      {renderScreen()}
    </NavigationContext.Provider>
  );
};

export default AppNavigator;
