import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type SocialItem  = {
    name: keyof typeof Ionicons.glyphMap;
    color: string;
};
const SOCIALS: SocialItem[] = [
    { name: "logo-facebook", color: "#03A9f4" },
    { name: "logo-twitter", color: "#3B5998" },
    { name: "logo-instagram", color: "#E1306c" },
];
export default function SocialIcons() {
    return (
        <View style={styles.container}>
            {SOCIALS.map((social) => (
                <TouchableOpacity key={social.name} style={styles.button}>
                    <Ionicons name={item.name} size={26} color={item.color} />
                </TouchableOpacity>
            ))}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },
    button: {
        marginHorizontal: 14,
    },
});
