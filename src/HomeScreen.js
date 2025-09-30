import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  ActivityIndicator, 
  StyleSheet, 
  TouchableOpacity, 
  Image,
  Alert 
} from 'react-native';
import { getAllHotels, getHotelImageUrl } from './api'; // Asegúrate que la ruta sea correcta
import Icon from 'react-native-vector-icons/Ionicons'; 

// --- Componente de Item de Hotel ---
const HotelItem = ({ item, onEdit, onDelete }) => (
  <View style={styles.hotelItem}>
    <View style={styles.contentContainer}>
      {/* Contenedor de la imagen */}
      <Image
        style={styles.image}
        // Utiliza la función para construir la URL de la imagen
        source={{ uri: getHotelImageUrl(item.id) }} 
        // Puedes agregar un placeholder local si es necesario
        // defaultSource={require('./assets/placeholder-hotel.png')} 
      />
      {/* Contenedor de texto */}
      <View style={styles.textContainer}>
        <Text style={styles.hotelName} numberOfLines={1}>
          {item.nombre}
        </Text>
        <Text style={styles.hotelAddress} numberOfLines={2}>
          {item.direccion}
        </Text>
      </View>
    </View>

    {/* Contenedor de botones (Editar/Eliminar) */}
    <View style={styles.buttonContainer}>
      <TouchableOpacity 
        style={[styles.actionButton, styles.editButton]}
        onPress={() => onEdit(item.id)}
      >
        <Text style={styles.buttonText}>Editar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.actionButton, styles.deleteButton]}
        onPress={() => onDelete(item.id)}
      >
        <Text style={styles.buttonText}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  </View>
);
// ------------------------------------

/**
 * Pantalla principal (Home) que muestra la lista de hoteles.
 */
const HomeScreen = ({ navigation }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllHotels();
      setHotels(data);
    } catch (err) {
      setError(err.message);
      Alert.alert('Error', `No se pudieron cargar los hoteles: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id) => {
    // Aquí implementas la navegación a la pantalla de edición
    Alert.alert('Acción', `Navegar a Editar Hotel ${id}`);
    // navigation.navigate('EditHotel', { hotelId: id });
  };

  const handleDelete = (id) => {
    // Aquí implementas la lógica de confirmación y llamada a deleteHotel(id)
    Alert.alert('Acción', `Eliminar Hotel ${id}`);
    // Ejemplo: deleteHotel(id).then(fetchHotels).catch(...)
  };
  
  const handleCreate = () => {
    // Aquí implementas la navegación a la pantalla de creación
    Alert.alert('Acción', `Navegar a Crear Hotel`);
    // navigation.navigate('CreateHotel');
  };


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Cargando hoteles...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Ocurrió un error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchHotels}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Botón de Agregar Nuevo Hotel (Adaptado del diseño HTML) */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleCreate}
      >
        <Icon name="add-circle-outline" size={20} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Agregar Nuevo Hotel</Text>
      </TouchableOpacity>

      {/* Lista de Hoteles */}
      <FlatList
        data={hotels}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <HotelItem 
            item={item} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyList}>No hay hoteles disponibles.</Text>}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

// --- Estilos de la Pantalla ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5', 
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#10b981',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#10b981',
    padding: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    backgroundColor: '#10b981', // green-500
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 3,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  listContainer: {
    paddingBottom: 10,
  },
  hotelItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0', 
    padding: 12,
    marginBottom: 10,
    elevation: 1,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 64, 
    height: 64, 
    borderRadius: 8, 
    marginRight: 10,
    backgroundColor: '#eee', 
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  hotelName: {
    color: '#374151', 
    fontSize: 17,
    fontWeight: '600',
  },
  hotelAddress: {
    color: '#6b7280', 
    fontSize: 13,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  actionButton: {
    width: 70, 
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8, // Espacio entre botones
  },
  editButton: {
    backgroundColor: '#059669', // Más oscuro para editar
  },
  deleteButton: {
    backgroundColor: '#ef4444', // Rojo para eliminar
  },
  buttonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '500',
  },
  emptyList: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#6b7280',
  },
});

export default HomeScreen;