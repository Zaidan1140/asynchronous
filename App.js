import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  const [laporan, setLaporan] = useState("");
  const [status, setStatus] = useState("");
  const [pdfReady, setPdfReady] = useState(false);

  const generatePDF = async () => {
    setStatus("Membuat PDF...");
    setPdfReady(false);

    await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

    setStatus("PDF Berhasil Dibuat");
    setPdfReady(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📄 Cetak Laporan PDF</Text>

      <TextInput
        style={styles.input}
        placeholder="Tulis laporan di sini..."
        multiline
        value={laporan}
        onChangeText={setLaporan}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={generatePDF}
      >
        <Text style={styles.buttonText}>
          Cetak PDF
        </Text>
      </TouchableOpacity>

      {status !== "" && (
        <Text style={styles.status}>{status}</Text>
      )}

      {pdfReady && (
        <TouchableOpacity style={styles.downloadBtn}>
          <Text style={styles.buttonText}>
            Download PDF
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    height: 150,
    padding: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
  },
  downloadBtn: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  status: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 16,
  },
});