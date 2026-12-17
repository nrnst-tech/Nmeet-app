import {
  MediaStream,
  RTCIceCandidate,
  RTCPeerConnection,
  RTCSessionDescription,
  mediaDevices,
} from 'react-native-webrtc';

export type CallType = 'audio' | 'video';

export interface WebRTCChannelCallbacks {
  onLocalStream?: (stream: MediaStream | null) => void;
  onRemoteStream?: (stream: MediaStream | null) => void;
  onIceCandidate?: (candidate: RTCIceCandidate) => void;
  onConnectionStateChange?: (state: string) => void;
}

const DEFAULT_ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

export class WebRTCChannel {
  private peerConnection: RTCPeerConnection | null = null;
  private localStream: MediaStream | null = null;
  private remoteStream: MediaStream | null = null;
  private callbacks: WebRTCChannelCallbacks;

  constructor(callbacks: WebRTCChannelCallbacks = {}) {
    this.callbacks = callbacks;
  }

  async startCall(callType: CallType): Promise<RTCSessionDescription> {
    this.cleanup();

    const stream = await mediaDevices.getUserMedia({
      audio: true,
      video:
        callType === 'video'
          ? {
              facingMode: 'user',
              width: { ideal: 1280 },
              height: { ideal: 720 },
              frameRate: { ideal: 30 },
            }
          : false,
    });

    this.localStream = stream;
    this.callbacks.onLocalStream?.(stream);

    const pc = new RTCPeerConnection({ iceServers: DEFAULT_ICE_SERVERS });
    this.peerConnection = pc;

    stream.getTracks().forEach(track => {
      pc.addTrack(track, stream);
    });

    (pc as any).ontrack = (event: any) => {
      const [incomingStream] = event.streams || [];
      if (incomingStream) {
        this.remoteStream = incomingStream;
        this.callbacks.onRemoteStream?.(incomingStream);
      }
    };

    (pc as any).onicecandidate = (event: any) => {
      if (event.candidate) {
        this.callbacks.onIceCandidate?.(event.candidate);
      }
    };

    (pc as any).onconnectionstatechange = () => {
      this.callbacks.onConnectionStateChange?.(
        (pc as any).connectionState || 'connecting',
      );
    };

    const offer = await pc.createOffer({});
    await pc.setLocalDescription(offer);
    return offer as RTCSessionDescription;
  }

  async handleRemoteAnswer(answer: { type: string; sdp: string }) {
    if (!this.peerConnection) {
      return;
    }
    await this.peerConnection.setRemoteDescription(
      new RTCSessionDescription(answer),
    );
  }

  async addIceCandidate(candidate: {
    candidate: string;
    sdpMid?: string | null;
    sdpMLineIndex?: number | null;
  }) {
    if (!this.peerConnection) {
      return;
    }
    await this.peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
  }

  toggleMute(muted: boolean) {
    if (!this.localStream) {
      return;
    }
    this.localStream.getAudioTracks().forEach(track => {
      track.enabled = !muted;
    });
  }

  toggleVideo(videoOff: boolean) {
    if (!this.localStream) {
      return;
    }
    this.localStream.getVideoTracks().forEach(track => {
      track.enabled = !videoOff;
    });
  }

  switchCamera() {
    if (!this.localStream) {
      return;
    }
    this.localStream.getVideoTracks().forEach(track => {
      if (typeof (track as any)._switchCamera === 'function') {
        (track as any)._switchCamera();
      }
    });
  }

  cleanup() {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
      this.callbacks.onLocalStream?.(null);
    }
    if (this.remoteStream) {
      this.remoteStream = null;
      this.callbacks.onRemoteStream?.(null);
    }
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }
  }
}
