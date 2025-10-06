import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props = {
  title: string;
  thumbnail?: string | number;
  language?: 'es' | 'en';
  completed: boolean;
  onToggleCompleted: () => void;
  onOpen: () => void;
  // Props específicas para PDFs
  isPdf?: boolean;
  pdfColor?: string;
  pdfIcon?: string;
};

export default function MediaCard({ title, thumbnail, language, completed, onToggleCompleted, onOpen, isPdf = false, pdfColor = '#6C63FF', pdfIcon = 'file-document' }: Props) {
  return (
    <TouchableOpacity onPress={onOpen} activeOpacity={0.85} style={{ width: 220, marginRight: 12 }}>
      <View style={{ backgroundColor: '#0A0A0A', borderWidth: 1, borderColor: '#222', borderRadius: 12, overflow: 'hidden', height: 220 }}>
        {isPdf ? (
          // Diseño especial para PDFs
          <View style={{ width: '100%', height: 120, backgroundColor: pdfColor, alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {/* Patrón de fondo sutil */}
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1 }}>
              <View style={{ position: 'absolute', top: 10, left: 10, width: 20, height: 20, backgroundColor: '#fff', borderRadius: 2 }} />
              <View style={{ position: 'absolute', top: 20, left: 20, width: 15, height: 15, backgroundColor: '#fff', borderRadius: 2 }} />
              <View style={{ position: 'absolute', top: 30, left: 15, width: 25, height: 15, backgroundColor: '#fff', borderRadius: 2 }} />
              <View style={{ position: 'absolute', bottom: 20, right: 20, width: 18, height: 18, backgroundColor: '#fff', borderRadius: 2 }} />
              <View style={{ position: 'absolute', bottom: 10, right: 10, width: 22, height: 12, backgroundColor: '#fff', borderRadius: 2 }} />
            </View>
            {/* Icono principal */}
            <MaterialCommunityIcons name={pdfIcon as any} color="#fff" size={48} />
            {/* Indicador de PDF */}
            <View style={{ position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 }}>
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>PDF</Text>
            </View>
          </View>
        ) : thumbnail ? (
          typeof thumbnail === 'string' ? (
            <Image source={{ uri: thumbnail }} style={{ width: '100%', height: 120 }} resizeMode="cover" />
          ) : (
            <Image source={thumbnail} style={{ width: '100%', height: 120 }} resizeMode="cover" />
          )
        ) : (
          <View style={{ width: '100%', height: 120, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' }}>
            <MaterialCommunityIcons name="image-off" color="#666" size={28} />
          </View>
        )}
        <View style={{ padding: 12, paddingBottom: 16, flex: 1, justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', minHeight: 36, marginBottom: 8 }}>
            <Text numberOfLines={2} style={{ color: '#fff', fontSize: 14, fontWeight: '600', flex: 1, paddingRight: 8, lineHeight: 18 }}>{title}</Text>
            {language && (
              <View style={{ paddingVertical: 2, paddingHorizontal: 6, borderRadius: 6, borderWidth: 1, borderColor: '#333', marginLeft: 8 }}>
                <Text style={{ color: '#bbb', fontSize: 10 }}>{language.toUpperCase()}</Text>
              </View>
            )}
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={onToggleCompleted} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <MaterialCommunityIcons name={completed ? 'check-circle' : 'checkbox-blank-circle-outline'} size={22} color={completed ? '#6C63FF' : '#666'} />
            </TouchableOpacity>
            {completed && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <MaterialCommunityIcons name="eye" size={16} color="#6C63FF" />
                <Text style={{ color: '#6C63FF', fontSize: 12 }}>Visto</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}


