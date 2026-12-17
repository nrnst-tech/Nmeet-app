const { Chat } = require('@kesha-antonov/react-native-chat');

jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    GestureHandlerRootView: ({ children, ...props }) =>
      React.createElement(View, props, children),
  };
});

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardProvider: ({ children }) => children,
}));

jest.mock('@kesha-antonov/react-native-chat', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    Chat: Object.assign(
      ({ children }) => React.createElement(View, null, children),
      {
        append: (currentMessages = [], messages = []) => [
          ...messages,
          ...currentMessages,
        ],
      },
    ),
    Bubble: View,
    Composer: View,
    InputToolbar: View,
    Send: View,
  };
});

jest.mock('react-native-image-picker', () => ({
  launchImageLibrary: jest.fn(),
}));

jest.mock('@react-native-documents/picker', () => ({
  pick: jest.fn(),
  types: { allFiles: '*/*' },
}));

jest.mock('react-native-webrtc', () => {
  const { View } = require('react-native');
  return {
    RTCPeerConnection: jest.fn(),
    RTCSessionDescription: jest.fn(),
    RTCIceCandidate: jest.fn(),
    MediaStream: jest.fn(),
    RTCView: View,
    mediaDevices: {
      getUserMedia: jest.fn(),
    },
  };
});

jest.mock('react-native-vector-icons/Ionicons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ name, ...props }) => React.createElement(Text, props, name);
});
