import React, { useState } from "react";
import { StyleSheet, Dimensions, View, Text, TouchableOpacity, ScrollView, Image, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';

export default function PDFViewer({ route }: any) {
  const { title, subtitle, description, pdfUrl, color } = route.params;
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);


  const handleOpenPDF = async () => {
    try {
      setIsLoading(true);

      // Abrir el PDF en el navegador integrado
      const result = await WebBrowser.openBrowserAsync(pdfUrl, {
        presentationStyle: WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
        controlsColor: color || '#E53935',
        showTitle: true,
        enableBarCollapsing: true,
        showInRecents: true,
      });
    } catch (error) {
      console.error('Error al abrir PDF:', error);
      Alert.alert('Error', 'No se pudo abrir el documento PDF');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000', '#111', '#222']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>{title || "Recurso Educativo"}</Text>
        </View>
        
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.pdfIconContainer}>
              <MaterialCommunityIcons name="file-pdf-box" size={100} color={color || '#E53935'} />
              <View style={[styles.iconGlow, { backgroundColor: color || '#E53935' }]} />
            </View>
            
            {subtitle && (
              <Text style={styles.documentTitle}>{subtitle}</Text>
            )}

            {description && (
              <Text style={styles.description}>{description}</Text>
            )}
            
            <View style={styles.actionsContainer}>
                <TouchableOpacity 
                  style={[styles.primaryButton, { backgroundColor: color || '#E53935' }]} 
                  onPress={handleOpenPDF}
                  disabled={isLoading}
                >
                  <MaterialCommunityIcons name="eye" size={20} color="#fff" />
                  <Text style={styles.buttonText}>
                    {isLoading ? 'Abriendo...' : 'Leer PDF'}
                  </Text>
                </TouchableOpacity>
            </View>
            
            <View style={styles.infoContainer}>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="file-document" size={16} color="#888" />
                <Text style={styles.infoText}>Formato PDF</Text>
              </View>
              <View style={styles.infoItem}>
                <MaterialCommunityIcons name="clock-outline" size={16} color="#888" />
                <Text style={styles.infoText}>Lectura estimada: 10-15 min</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 15,
    padding: 8,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  pdfIconContainer: {
    position: 'relative',
    marginBottom: 30,
  },
  iconGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    opacity: 0.1,
    borderRadius: 60,
  },
    documentTitle: {
      color: '#fff',
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 15,
    },
  description: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  actionsContainer: {
    width: '100%',
    marginBottom: 40,
  },
  primaryButton: {
    marginBottom: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    color: '#888',
    fontSize: 14,
    marginLeft: 8,
  },
});
