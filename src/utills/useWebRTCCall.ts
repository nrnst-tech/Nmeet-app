import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { MediaStream } from 'react-native-webrtc';
import { CallType, WebRTCChannel } from './webrtc';

export const useWebRTCCall = () => {
  const webrtcRef = useRef<WebRTCChannel | null>(null);
  const [activeCallType, setActiveCallType] = useState<CallType | null>(null);
  const [callStatus, setCallStatus] = useState('Connecting...');
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  useEffect(() => {
    return () => {
      webrtcRef.current?.cleanup();
    };
  }, []);

  const startCall = useCallback(async (type: CallType) => {
    try {
      setActiveCallType(type);
      setCallStatus('Initializing WebRTC channel...');
      setIsMuted(false);
      setIsVideoOff(false);

      const channel = new WebRTCChannel({
        onLocalStream: stream => setLocalStream(stream),
        onRemoteStream: stream => setRemoteStream(stream),
        onConnectionStateChange: state => {
          setCallStatus(state.charAt(0).toUpperCase() + state.slice(1));
        },
      });
      webrtcRef.current = channel;

      await channel.startCall(type);
      setCallStatus('Waiting for peer...');
    } catch {
      setActiveCallType(null);
      Alert.alert(
        'Call Error',
        'Could not start WebRTC call. Please verify camera/microphone permissions.',
      );
    }
  }, []);

  const endCall = useCallback(() => {
    webrtcRef.current?.cleanup();
    webrtcRef.current = null;
    setActiveCallType(null);
    setLocalStream(null);
    setRemoteStream(null);
    setIsMuted(false);
    setIsVideoOff(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev;
      webrtcRef.current?.toggleMute(next);
      return next;
    });
  }, []);

  const toggleVideo = useCallback(() => {
    setIsVideoOff(prev => {
      const next = !prev;
      webrtcRef.current?.toggleVideo(next);
      return next;
    });
  }, []);

  const switchCamera = useCallback(() => {
    webrtcRef.current?.switchCamera();
  }, []);

  return {
    activeCallType,
    callStatus,
    localStream,
    remoteStream,
    isMuted,
    isVideoOff,
    startCall,
    endCall,
    toggleMute,
    toggleVideo,
    switchCamera,
  };
};
