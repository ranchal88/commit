import React, { useState } from 'react';
import { View, Text, Dimensions, StatusBar, Image, TouchableOpacity, Alert, ScrollView, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgXml } from 'react-native-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing } from '../theme/tokens';
import { styles } from './styles/Profile.styles';

const { width, height } = Dimensions.get('window');

// Contenido del SVG para el fondo del perfil
const profileSvgContent = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="640" height="640" viewBox="0 0 640 640" role="img" artist="Katerina Limpitsouni" source="https://undraw.co/"><defs><clipPath id="a-160"><circle cx="320" cy="320" r="320" transform="translate(980 239)" fill="none" stroke="#707070" stroke-width="1"/></clipPath></defs><g transform="translate(-33 100)"><circle cx="320" cy="320" r="320" transform="translate(33 -100)" fill="#f2f2f2"/><g transform="translate(-947 -339)" clip-path="url(#a-160)"><g transform="translate(-433.976 85.328)"><path d="M1058.619,314.491l-6.877,33.775-33.668,56.586-41.521-17.734S920.135,328,955.587,319.553a31.091,31.091,0,0,0,11.772-5.245c6.968-5.245,9.149-12.885,9.149-20.356,0-12.336-5.764-24.229-5.764-24.229l72.627-22.872a116,116,0,0,0-5.215,29.429c-.549,19.823,6.8,29.52,12.824,34.171a22.021,22.021,0,0,0,7.64,4.041Z" transform="translate(740.266 176.516)" fill="#ed9da0"/><path d="M1054.149,260.58a57.181,57.181,0,1,1-16.72-40.665A57.425,57.425,0,0,1,1054.149,260.58Z" transform="translate(737.859 153.576)" fill="#ed9da0"/><path d="M1016.181,348.1s-29.7-41.17-18.511-57.165l-50.182,20.57s-30.207-3.66-41.17,41.414a77.964,77.964,0,0,0-1.876,22.872c.4,6.8-.518,18.771-8.264,34.247-12.4,24.778-9.576,81.639,15.767,87.28s34.339,2.806,34.339,2.806-3.37,103.047-18.008,114.864S965.588,624,965.588,624s44.891,2.257,67.976,5.627,87.829-11.817,87.829-11.817-9.576-43.366-12.946-70.95-11.268-86.335-11.268-86.335l57.44-77.766s10.125-47.01-25.342-67.839S1080.482,289,1080.482,289s-35.589,57.943-54.161,60.794C1026.321,349.794,1019.261,352.631,1016.181,348.1Z" transform="translate(711.48 198.637)" fill="#6c63ff"/><path d="M932.516,338.47s-.564,18.587,2.806,25.922,15.767,47.864,15.767,47.864H922.94s15.248-16.331,14.074-24.214S932.516,338.47,932.516,338.47Z" transform="translate(729.273 224.6)" opacity="0.1"/><path d="M1014.766,457.584s-62.182-15.248-67.976-28.163S925,387.5,925,387.5l6.557-8.844L961.809,402.4s36.031,28.712,52.926,31.533S1014.766,457.584,1014.766,457.584Z" transform="translate(730.354 245.692)" fill="#ed9da0"/><path d="M1014.766,457.584s-62.182-15.248-67.976-28.163S925,387.5,925,387.5l6.557-8.844L961.809,402.4s36.031,28.712,52.926,31.533S1014.766,457.584,1014.766,457.584Z" transform="translate(730.354 245.692)" opacity="0.05"/><path d="M1057.793,382.519v33.729h-5.428a157.85,157.85,0,0,0-76.534,19.808l-10.182,5.657-2.729,1.525-17.459-39.31,16.331-14.638h.839c3.995.381,21.271,1.83,28.59-.64,6.953-2.363,15.584-9.85,36.062-4.574,10.094,2.577,18.709,13.891,28.5,10.354Z" transform="translate(741.091 247.566)" fill="#ed9da0"/><path d="M1098.089,355.356l11.268,12.656v30.695s-9.545,96.841-40.042,107.545-84.688-6.206-84.688-6.206-14.013-37.16-7.456-39.4,57.943-15.828,57.943-15.828-.732-56.815,10.536-73.71c0,0-7.319-52.911,18.023-54.039S1098.089,355.356,1098.089,355.356Z" transform="translate(756.817 213.355)" fill="#6c63ff"/><path d="M960.79,337.55l17.627,72.429S992.323,409.9,960.79,337.55Z" transform="translate(749.137 224.117)" opacity="0.1"/><path d="M1005.862,329.61s-23.086,37.815-14.074,76.9l4.3.32S988.4,388.727,1005.862,329.61Z" transform="translate(764.31 219.95)" opacity="0.1"/><path d="M978.433,386.85s-5.627,39.4,4.574,55.168c0,0-20.616,8.447-49.557,6.755l-19.7-61.923Z" transform="translate(724.45 249.99)" fill="#6c63ff"/><path d="M559.363,249.976c-6.68.87-11.719-5.966-14.055-12.283s-4.116-13.673-9.924-17.086c-7.934-4.662-18.085.945-27.158-.593-10.254-1.738-16.91-12.6-17.434-22.974s3.609-20.362,7.661-29.933l1.415,11.9a23.586,23.586,0,0,1,10.305-20.616l-1.816,17.45a18.523,18.523,0,0,1,21.306-15.335l-.287,10.4c11.836-1.408,23.773-2.816,35.642-1.745s23.822,4.827,32.818,12.645c13.457,11.693,18.371,30.945,16.723,48.707s-8.972,34.424-16.615,50.538c-1.921,4.054-4.578,8.626-9.034,9.143-4,.463-7.667-2.882-8.912-6.72a24.338,24.338,0,0,1,.108-11.959c1.126-5.984,2.543-12.1,1.487-18.093s-5.372-11.92-11.415-12.655-12.228,6.174-9.322,11.523Z" transform="translate(1186.412 171.578)" fill="#090814"/></g></g></g></svg>`;

export default function Profile() {
  const navigation = useNavigation<any>();
  
  // Estado para simular los días sin porno (esto se conectará con datos reales después)
  const [daysWithoutPorn, setDaysWithoutPorn] = useState(12);
  const [showContract, setShowContract] = useState(false);

  // Datos de ejemplo para las encuestas (5 variables evaluadas cada 7-8 días)
  const surveyData = [
    { day: 0, procrastination: 8, impulses: 9, energy: 3, focus: 4, mood: 5 },
    { day: 7, procrastination: 6, impulses: 7, energy: 5, focus: 6, mood: 6 },
    { day: 14, procrastination: 5, impulses: 6, energy: 6, focus: 7, mood: 7 },
    { day: 21, procrastination: 4, impulses: 5, energy: 7, focus: 8, mood: 8 },
  ];

  // Razones para dejar el porno (ejemplo)
  const reasons = [
    "Mejorar mi concentración",
    "Tener más energía",
    "Mejorar mis relaciones",
    "Ser más productivo",
    "Sentirme mejor conmigo mismo"
  ];

  // Objetivos al dejar el porno (ejemplo)
  const goals = [
    "Leer más libros",
    "Ejercitarme regularmente",
    "Aprender una nueva habilidad",
    "Pasar más tiempo con familia",
    "Desarrollar un hobby"
  ];

  const getRemainingDays = () => {
    const remaining = 75 - daysWithoutPorn;
    if (remaining <= 0) {
      return "¡Has completado el reto! ¡Enhorabuena!";
    }
    return `Te quedan ${remaining} días para estar sanado`;
  };

  const getCompletionDate = () => {
    const startDate = new Date(); // Fecha de inicio (hoy)
    startDate.setDate(startDate.getDate() - daysWithoutPorn); // Retroceder los días ya cumplidos
    
    const completionDate = new Date(startDate);
    completionDate.setDate(completionDate.getDate() + 75); // Sumar 75 días
    
    return completionDate.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header: logo izquierda, título "Perfil" */}
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        <View style={styles.headerActions}>
          <View style={styles.titleContainer}>
            <MaterialCommunityIcons name="account" size={18} color={colors.white} style={{ marginRight: spacing.sm }} />
            <Text style={styles.headerTitle}>Perfil</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton} accessibilityLabel="Volver a Home">
            <MaterialCommunityIcons name="home" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        bounces={false}
        overScrollMode="never"
      >
        {/* Header horizontal: SVG izquierda + Info días derecha */}
        <View style={styles.headerContainer}>
          {/* SVG a la izquierda */}
          <View style={styles.svgSection}>
          <View style={styles.svgContainer}>
            <SvgXml xml={profileSvgContent} width="100%" height="100%" />
            </View>
          </View>

          {/* Información de días a la derecha */}
          <View style={styles.daysInfoCard}>
            <Text style={styles.remainingDaysText}>{getRemainingDays()}</Text>
            
            <View style={styles.dateInfo}>
              <MaterialCommunityIcons name="flag" size={16} color="#4ADE80" />
              <Text style={styles.completionDate}>
                Habrás cumplido el reto el {getCompletionDate()}
              </Text>
            </View>
            
            <View style={styles.currentProgress}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${(daysWithoutPorn / 75) * 100}%` }]} />
              </View>
              <Text style={styles.daysCounter}>
                {daysWithoutPorn} / 75 días
              </Text>
            </View>
          </View>
        </View>

        {/* Gráfico de progreso */}
        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Tu Progreso</Text>
          <View style={styles.chart}>
            {/* Simulación de gráfico de líneas */}
            <View style={styles.chartArea}>
              <View style={styles.chartGrid}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <View key={i} style={[styles.gridLine, { bottom: `${i * 10}%` }]} />
                ))}
              </View>
              <View style={styles.chartLines}>
                {/* Línea de Procrastinación */}
                <View style={[styles.chartLine, { backgroundColor: '#FF6B6B' }]}>
                  {surveyData.map((point, index) => (
                    <View 
                      key={index} 
                      style={[
                        styles.dataPoint, 
                        { 
                          left: `${(point.day / 21) * 100}%`,
                          bottom: `${point.procrastination * 10}%`
                        }
                      ]} 
                    />
                  ))}
                </View>
                {/* Línea de Energía */}
                <View style={[styles.chartLine, { backgroundColor: '#4ADE80' }]}>
                  {surveyData.map((point, index) => (
                    <View 
                      key={index} 
                  style={[
                        styles.dataPoint, 
                        { 
                          left: `${(point.day / 21) * 100}%`,
                          bottom: `${point.energy * 10}%`
                        }
                      ]} 
                    />
                  ))}
                </View>
                {/* Línea de Enfoque */}
                <View style={[styles.chartLine, { backgroundColor: '#6C63FF' }]}>
                  {surveyData.map((point, index) => (
                    <View 
                      key={index} 
                      style={[
                        styles.dataPoint, 
                        { 
                          left: `${(point.day / 21) * 100}%`,
                          bottom: `${point.focus * 10}%`
                        }
                      ]} 
                    />
                  ))}
                </View>
              </View>
            </View>
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#FF6B6B' }]} />
                <Text style={styles.legendText}>Procrastinación</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#4ADE80' }]} />
                <Text style={styles.legendText}>Energía</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#6C63FF' }]} />
                <Text style={styles.legendText}>Enfoque</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Razones para dejar el porno */}
        <View style={styles.reasonsContainer}>
          <Text style={styles.sectionTitle}>¿Por qué quiero dejar el porno?</Text>
          <View style={styles.reasonsList}>
            {reasons.map((reason, index) => (
              <View key={index} style={styles.reasonItem}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#4ADE80" />
                <Text style={styles.reasonText}>{reason}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addButton}>
              <MaterialCommunityIcons name="plus" size={20} color="#6C63FF" />
              <Text style={styles.addButtonText}>Agregar razón</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Objetivos */}
        <View style={styles.goalsContainer}>
          <Text style={styles.sectionTitle}>Mis objetivos</Text>
          <View style={styles.goalsList}>
            {goals.map((goal, index) => (
              <View key={index} style={styles.goalItem}>
                <MaterialCommunityIcons name="target" size={20} color="#FFB800" />
                <Text style={styles.goalText}>{goal}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addButton}>
              <MaterialCommunityIcons name="plus" size={20} color="#6C63FF" />
              <Text style={styles.addButtonText}>Agregar objetivo</Text>
                </TouchableOpacity>
          </View>
        </View>

        {/* Botones de acción */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowContract(true)}
          >
            <MaterialCommunityIcons name="file-document-outline" size={24} color="#fff" />
            <Text style={styles.actionButtonText}>Ver mi contrato</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: '#FF6B6B' }]}
            onPress={() => Alert.alert('Bloquear Apps', 'Funcionalidad de bloqueo de apps')}
          >
            <MaterialCommunityIcons name="shield-lock" size={24} color="#fff" />
            <Text style={styles.actionButtonText}>Bloquear apps</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Modal del contrato */}
      <Modal
        visible={showContract}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowContract(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.pdfContainer}>
            {/* Header del PDF */}
            <View style={styles.pdfHeader}>
              <View style={styles.pdfHeaderLeft}>
                <MaterialCommunityIcons name="file-document" size={20} color="#666" />
                <Text style={styles.pdfTitle}>CONTRATO DE COMPROMISO PERSONAL</Text>
              </View>
              <TouchableOpacity onPress={() => setShowContract(false)} style={styles.closeButton}>
                <MaterialCommunityIcons name="close" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Contenido del contrato */}
            <ScrollView 
              style={styles.pdfContent} 
              contentContainerStyle={styles.pdfContentContainer}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.contractDocument}>
                {/* Encabezado del contrato */}
                <View style={styles.contractHeader}>
                  <Text style={styles.contractTitle}>CONTRATO DE COMPROMISO PERSONAL</Text>
                  <Text style={styles.contractSubtitle}>Para la Recuperación y Mejora Personal</Text>
                </View>

                {/* Información de las partes */}
                <View style={styles.partiesSection}>
                  <Text style={styles.contractSectionTitle}>PARTES CONTRATANTES:</Text>
                  <Text style={styles.partyText}>
                    <Text style={styles.bold}>PRIMERA PARTE:</Text> Yo, [Tu nombre completo], mayor de edad, con DNI [número], domiciliado en [dirección].
                  </Text>
                  <Text style={styles.partyText}>
                    <Text style={styles.bold}>SEGUNDA PARTE:</Text> Mi yo futuro, representado por mis valores, metas y compromiso personal.
                  </Text>
                </View>

                {/* Objeto del contrato */}
                <View style={styles.objectSection}>
                  <Text style={styles.contractSectionTitle}>OBJETO DEL CONTRATO:</Text>
                  <Text style={styles.objectText}>
                    El presente contrato tiene por objeto establecer un compromiso formal y solemne para la eliminación completa del consumo de contenido pornográfico durante un período de setenta y cinco (75) días consecutivos, con el fin de mejorar la calidad de vida, aumentar la productividad y alcanzar objetivos personales y profesionales.
                  </Text>
                </View>

                {/* Cláusulas */}
                <View style={styles.clausesSection}>
                  <Text style={styles.contractSectionTitle}>CLÁUSULAS DEL COMPROMISO:</Text>
                  
                  <Text style={styles.clauseText}>
                    <Text style={styles.bold}>PRIMERA:</Text> Me comprometo a no consumir, visualizar o acceder a contenido pornográfico de cualquier tipo durante los próximos setenta y cinco (75) días.
                  </Text>
                  
                  <Text style={styles.clauseText}>
                    <Text style={styles.bold}>SEGUNDA:</Text> Durante este período, dedicaré mi tiempo y energía a actividades productivas, saludables y que contribuyan a mi desarrollo personal.
                  </Text>
                  
                  <Text style={styles.clauseText}>
                    <Text style={styles.bold}>TERCERA:</Text> Trabajaré activamente en el cumplimiento de mis objetivos personales y profesionales establecidos.
                  </Text>
                  
                  <Text style={styles.clauseText}>
                    <Text style={styles.bold}>CUARTA:</Text> Mantendré mi compromiso incluso durante momentos de dificultad, recordando los beneficios a largo plazo.
                  </Text>
                  
                  <Text style={styles.clauseText}>
                    <Text style={styles.bold}>QUINTA:</Text> Celebraré cada día de progreso como una victoria personal y un paso hacia mi mejor versión.
                  </Text>
                </View>

                {/* Duración */}
                <View style={styles.durationSection}>
                  <Text style={styles.contractSectionTitle}>DURACIÓN:</Text>
                  <Text style={styles.durationText}>
                    El presente contrato tendrá una duración de setenta y cinco (75) días consecutivos, comenzando desde la fecha de firma.
                  </Text>
                </View>

                {/* Firma */}
                <View style={styles.signatureSection}>
                  <Text style={styles.contractSectionTitle}>FIRMA Y ACEPTACIÓN:</Text>
                  <Text style={styles.signatureText}>
                    Al firmar este contrato, declaro haber leído y comprendido todas las cláusulas, y me comprometo solemnemente a cumplirlas en su totalidad.
                  </Text>
                  
                  <View style={styles.signatureBox}>
                    <Text style={styles.signatureLabel}>Firma:</Text>
                    <View style={styles.signatureLine} />
                    <Text style={styles.signatureLabel}>Fecha: {new Date().toLocaleDateString('es-ES')}</Text>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}