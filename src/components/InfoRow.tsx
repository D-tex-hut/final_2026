import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type InfoRowProps = {
    icon : keyof typeof Ionicons.glyphMap;
    text: string;
};
export default function InfoRow({ icon, text }: InfoRowProps) {
    return (
        <View style={styles.row}>
            <Ionicons name={icon} size={22} color="black" />
            <Text style={styles.text}>{text}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    text: {
        fontSize: 16,
        marginLeft: 12,
        color: "#1A1A1A",
        fontWeight: "500",
    },
});
