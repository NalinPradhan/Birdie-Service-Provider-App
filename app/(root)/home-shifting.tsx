import { useState } from "react";
import { StyleSheet, ScrollView, TextInput, Platform } from "react-native";
import { router } from "expo-router";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function HomeShiftingScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const [date, setDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [formData, setFormData] = useState<{
    fromAddress: string;
    toAddress: string;
    items: string;
    specialInstructions: string;
  }>({
    fromAddress: "",
    toAddress: "",
    items: "",
    specialInstructions: "",
  });

  const handleDateChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSubmit = () => {
    // TODO: Implement booking submission
    console.log("Booking submitted:", { ...formData, date });
    router.push("./booking-confirmation");
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title">Home Shifting Service</ThemedText>
        <ThemedText style={styles.description}>
          Professional movers and packers at your service
        </ThemedText>

        <ThemedView style={styles.form}>
          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>From Address</ThemedText>
            <TextInput
              style={styles.input}
              value={formData.fromAddress}
              onChangeText={(text) =>
                setFormData({ ...formData, fromAddress: text })
              }
              placeholder="Enter pickup address"
              placeholderTextColor="#666"
            />
          </ThemedView>

          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>To Address</ThemedText>
            <TextInput
              style={styles.input}
              value={formData.toAddress}
              onChangeText={(text) =>
                setFormData({ ...formData, toAddress: text })
              }
              placeholder="Enter delivery address"
              placeholderTextColor="#666"
            />
          </ThemedView>

          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>Items to Move</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.items}
              onChangeText={(text) => setFormData({ ...formData, items: text })}
              placeholder="List major items to be moved"
              placeholderTextColor="#666"
              multiline
              numberOfLines={4}
            />
          </ThemedView>

          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>Preferred Date</ThemedText>
            {Platform.OS === "ios" ? (
              <DateTimePicker
                value={date}
                mode="date"
                display="inline"
                onChange={handleDateChange}
                minimumDate={new Date()}
                style={styles.datePicker}
              />
            ) : (
              <>
                <ThemedView
                  style={styles.dateButton}
                  onTouchEnd={() => setShowDatePicker(true)}
                >
                  <ThemedText>{date.toLocaleDateString()}</ThemedText>
                </ThemedView>
                {showDatePicker && (
                  <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                    minimumDate={new Date()}
                  />
                )}
              </>
            )}
          </ThemedView>

          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>Special Instructions</ThemedText>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.specialInstructions}
              onChangeText={(text) =>
                setFormData({ ...formData, specialInstructions: text })
              }
              placeholder="Any special requirements or instructions"
              placeholderTextColor="#666"
              multiline
              numberOfLines={4}
            />
          </ThemedView>

          <ThemedView style={styles.submitButton} onTouchEnd={handleSubmit}>
            <ThemedText style={styles.submitButtonText}>Book Now</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  description: {
    marginTop: 8,
    marginBottom: 24,
    opacity: 0.7,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e1e1e1",
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  datePicker: {
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  dateButton: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e1e1e1",
  },
  submitButton: {
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
