import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

// 10 seconds, 30 MB.
const uri =
  'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_30MB.mp4';

const LoopingVideo = ({ useCaching }: { useCaching: boolean }) => {
  const player = useVideoPlayer({ uri, useCaching }, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });
  return <VideoView player={player} style={styles.video} nativeControls={false} />;
};

export default function App() {
  const [useCaching, setUseCaching] = useState(false);
  return (
    <View style={styles.container}>
      <LoopingVideo key={String(useCaching)} useCaching={useCaching} />
      <Button title={`useCaching: ${useCaching}`} onPress={() => setUseCaching((on) => !on)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 24 },
  video: { width: '100%', aspectRatio: 16 / 9 },
});
