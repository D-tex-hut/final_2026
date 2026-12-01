import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InfoRow from '../components/InfoRow';
import SocialIcons from '../components/SocialIcons';

export default function ContactUsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={18} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Contact Us</Text>
      </View>

      <Image
        source={require('../../assets/images/contact.png')}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <InfoRow icon="location" text="Connaught Place, Delhi, 110001" />
        <InfoRow icon="time" text="08-00 to 22-00 , All days of week" />
        <InfoRow icon="call" text="1800-420-8400" />
      </View>

      <SocialIcons />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    backgroundColor: '#9C6BFF',
    borderRadius: 6,
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  image: {
    width: '100%',
    height: 260,
    marginTop: 10,
  },
  info: {
    paddingHorizontal: 24,
    marginTop: 30,
  },
});