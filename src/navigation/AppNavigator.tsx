import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BackHandler, StatusBar, StyleSheet, View } from 'react-native';
import CommonBackground from '../customComponents/ScreenWrapper';
import ChatScreen from '../screens/ChatScreen';
import HomeScreen, { Contact } from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SplashScreen from '../screens/SplashScreen';
import { COLORS } from '../utills/color/color';
import { storage, STORAGE_KEYS } from '../utills/storage';
import { STRINGS } from '../utills/common/strings';

const ROUTES = STRINGS.navigation.routes;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];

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
    throw new Error(STRINGS.navigation.contextError);
  }
  return ctx;
};

interface AppNavigatorProps {
  initialRoute?: RouteName;
}

const AppNavigator: React.FC<AppNavigatorProps> = ({
  initialRoute = ROUTES.login,
}) => {
  const [stack, setStack] = useState<RouteName[]>([initialRoute]);
  const [checkingSplash, setCheckingSplash] = useState<boolean>(true);
  const [showSplash, setShowSplash] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState<string>('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      const hasSeenSplash = await storage.getItem(STORAGE_KEYS.HAS_SEEN_SPLASH);
      if (isMounted) {
        if (!hasSeenSplash) {
          setShowSplash(true);
        }
        setCheckingSplash(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSplashFinish = useCallback(async () => {
    await storage.setItem(
      STORAGE_KEYS.HAS_SEEN_SPLASH,
      STRINGS.navigation.splashSeenValue,
    );
    setShowSplash(false);
  }, []);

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
      STRINGS.navigation.hardwareBackPress,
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
      case ROUTES.chat:
        if (selectedContact) {
          return (
            <ChatScreen
              contact={selectedContact}
              userEmail={userEmail}
              onBack={() => (canGoBack ? goBack() : replace(ROUTES.home))}
            />
          );
        }
      // falls through to Home if no contact is selected
      case ROUTES.home:
        return (
          <HomeScreen
            userEmail={userEmail}
            onSelectContact={contact => {
              setSelectedContact(contact);
              navigate(ROUTES.chat);
            }}
            onLogout={() => {
              setUserEmail('');
              setSelectedContact(null);
              resetTo(ROUTES.login);
            }}
          />
        );
      case ROUTES.register:
        return (
          <RegisterScreen
            onRegisterSuccess={({ email }) => {
              setUserEmail(email);
              resetTo(ROUTES.home);
            }}
            onNavigateToLogin={() =>
              canGoBack ? goBack() : replace(ROUTES.login)
            }
          />
        );
      case ROUTES.forgotPassword:
        return (
          <ForgotPasswordScreen
            initialEmail={forgotPasswordEmail}
            onResetSuccess={() => resetTo(ROUTES.login)}
            onNavigateToLogin={() =>
              canGoBack ? goBack() : replace(ROUTES.login)
            }
          />
        );
      case ROUTES.profile: {
        const displayName =
          selectedContact?.name ||
          userEmail.split('@')[0] ||
          STRINGS.common.defaultUserName;
        const displayInitials =
          selectedContact?.initials ||
          displayName.slice(0, 2).toUpperCase() ||
          STRINGS.common.defaultUserInitial;
        return (
          <ProfileScreen
            userName={displayName}
            userEmail={selectedContact?.email || userEmail}
            userPhone={selectedContact?.phone || ''}
            userInitials={displayInitials}
            userStatus={selectedContact?.status || STRINGS.common.statusOnline}
            userImage={selectedContact?.image ?? null}
            onBack={() => (canGoBack ? goBack() : replace(ROUTES.home))}
            onSave={() => (canGoBack ? goBack() : replace(ROUTES.home))}
          />
        );
      }
      case ROUTES.login:
      default:
        return (
          <LoginScreen
            onLoginSuccess={({ email }: { email: string }) => {
              setUserEmail(email);
              resetTo(ROUTES.home);
            }}
            onNavigateToSignUp={() => navigate(ROUTES.register)}
            onForgotPassword={(email: string) => {
              setForgotPasswordEmail(email);
              navigate(ROUTES.forgotPassword);
            }}
          />
        );
    }
  };
  StatusBar.setHidden(true);

  return (
    <NavigationContext.Provider value={value}>
      {checkingSplash ? (
        <View style={navigatorStyles.splashPlaceholder}>
          <CommonBackground />
        </View>
      ) : showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        renderScreen()
      )}
    </NavigationContext.Provider>
  );
};

const navigatorStyles = StyleSheet.create({
  splashPlaceholder: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
});

export default AppNavigator;
