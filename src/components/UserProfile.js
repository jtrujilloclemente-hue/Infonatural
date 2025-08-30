import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Bell, Save, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient';

const UserProfile = ({ user }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [alertType, setAlertType] = useState('Todos');
  const [radius, setRadius] = useState(50);
  const [receiveAlerts, setReceiveAlerts] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      setLoading(true);
      setError(''); // Limpiar errores anteriores

      // Obtener datos de la tabla 'users'
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('username, location_latitude, location_longitude')
        .eq('id', user.id)
        .single(); // Usar .single() para esperar un solo resultado

      if (userError && userError.code !== 'PGRST116') { // PGRST116 es "no rows found"
        setError('Error al cargar datos del usuario: ' + userError.message);
      } else if (userData) {
        setUsername(userData.username || '');
        setEmail(user.email || ''); // Email viene del objeto user de Supabase Auth
        setLatitude(userData.location_latitude || '');
        setLongitude(userData.location_longitude || '');
      } else {
        // Si no se encuentra el usuario en la tabla 'users', inicializar con datos de auth
        setEmail(user.email || '');
        setUsername(user.email.split('@')[0] || ''); // Un username por defecto
      }

      // Obtener preferencias de alerta de la tabla 'user_alerts'
      const { data: alertData, error: alertError } = await supabase
        .from('user_alerts')
        .select('alert_type, radius_km, is_active')
        .eq('user_id', user.id)
        .single();

      if (alertError && alertError.code !== 'PGRST116') { // PGRST116 es "no rows found"
        setError(prev => prev + ' Error al cargar preferencias de alerta: ' + alertError.message);
      } else if (alertData) {
        setAlertType(alertData.alert_type || 'Todos');
        setRadius(alertData.radius_km || 50);
        setReceiveAlerts(alertData.is_active);
      }
      setLoading(false);
    };

    fetchUserData();
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      // Actualizar tabla 'users'
      const { error: userUpdateError } = await supabase
        .from('users')
        .update({
          username: username,
          location_latitude: latitude,
          location_longitude: longitude,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (userUpdateError) throw userUpdateError;

      // Actualizar o insertar en 'user_alerts'
      const { data: existingAlert, error: fetchAlertError } = await supabase
        .from('user_alerts')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (fetchAlertError && fetchAlertError.code !== 'PGRST116') { // No rows found
        throw fetchAlertError;
      }

      if (existingAlert) {
        const { error: alertUpdateError } = await supabase
          .from('user_alerts')
          .update({
            alert_type: alertType,
            radius_km: radius,
            is_active: receiveAlerts,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingAlert.id);
        if (alertUpdateError) throw alertUpdateError;
      } else {
        // Insertar nueva preferencia de alerta
        const { error: alertInsertError } = await supabase
          .from('user_alerts')
          .insert({
            user_id: user.id, // Asegúrate de que user.id sea válido aquí
            alert_type: alertType,
            radius_km: radius,
            is_active: receiveAlerts
          });
        if (alertInsertError) throw alertInsertError;
      }

      setMessage('¡Perfil y preferencias actualizadas! Ahora estás más seguro que nunca.');
    } catch (err) {
      setError('Error al guardar: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          setMessage('¡Ubicación obtenida! Ahora la naturaleza sabe dónde encontrarte.');
        },
        (err) => {
          setError('Error al obtener ubicación: ' + err.message + '. Asegúrate de permitir la geolocalización.');
        }
      );
    } else {
      setError('Tu navegador no soporta geolocalización. ¡Qué anticuado!');
    }
  };

  if (!user) {
    return (
      <section id="profile-section" className="py-16 bg-gray-50 text-center">
        <p className="text-xl text-gray-600">Inicia sesión para ver y editar tu perfil.</p>
      </section>
    );
  }

  return (
    <section id="profile-section" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Mi Perfil y Preferencias
        </motion.h2>

        <motion.form
          onSubmit={handleSaveProfile}
          className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-200 space-y-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="username" className="block text-gray-700 text-sm font-bold mb-2">
                <User size={16} className="inline-block mr-2" /> Nombre de Usuario
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-gray-800"
                placeholder="Tu nombre de usuario"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                <Mail size={16} className="inline-block mr-2" /> Correo Electrónico
              </label>
              <input
                type="email"
                id="email"
                value={email}
                disabled
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-100 cursor-not-allowed text-gray-600"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <MapPin size={20} className="mr-2 text-blue-600" /> Tu Ubicación para Alertas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="latitude" className="block text-gray-700 text-sm font-bold mb-2">
                  Latitud
                </label>
                <input
                  type="number"
                  id="latitude"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-gray-800"
                  placeholder="Ej: 34.0522"
                  step="any"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-gray-700 text-sm font-bold mb-2">
                  Longitud
                </label>
                <input
                  type="number"
                  id="longitude"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-gray-800"
                  placeholder="Ej: -118.2437"
                  step="any"
                />
              </div>
            </div>
            <motion.button
              type="button"
              onClick={handleGetLocation}
              className="mt-4 w-full bg-blue-500 text-white py-3 rounded-xl font-bold text-lg shadow-md hover:bg-blue-600 transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MapPin size={20} className="mr-2" /> Obtener mi Ubicación Actual
            </motion.button>
          </div>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Bell size={20} className="mr-2 text-purple-600" /> Preferencias de Alerta
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="alertType" className="block text-gray-700 text-sm font-bold mb-2">
                  Tipo de Alerta
                </label>
                <select
                  id="alertType"
                  value={alertType}
                  onChange={(e) => setAlertType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-gray-800"
                >
                  <option value="Todos">Todos los tipos</option>
                  <option value="Terremoto">Terremotos</option>
                  <option value="Inundación">Inundaciones</option>
                  <option value="Tormenta Tropical">Tormentas Tropicales</option>
                  {/* Agrega más tipos según tu base de datos */}
                </select>
              </div>
              <div>
                <label htmlFor="radius" className="block text-gray-700 text-sm font-bold mb-2">
                  Radio de Alerta (km)
                </label>
                <input
                  type="number"
                  id="radius"
                  value={radius}
                  onChange={(e) => setRadius(parseInt(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-gray-800"
                  min="1"
                  max="500"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <input
                type="checkbox"
                id="receiveAlerts"
                checked={receiveAlerts}
                onChange={(e) => setReceiveAlerts(e.target.checked)}
                className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <label htmlFor="receiveAlerts" className="ml-2 block text-gray-700 text-sm font-bold">
                Recibir alertas personalizadas
              </label>
            </div>
          </div>

          {error && (
            <motion.p
              className="text-red-600 text-center mt-4 bg-red-50 p-3 rounded-lg border border-red-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.p>
          )}
          {message && (
            <motion.p
              className="text-green-600 text-center mt-4 bg-green-50 p-3 rounded-lg border border-green-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {message}
            </motion.p>
          )}

          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:from-green-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="animate-spin h-5 w-5 text-white mr-2" />
            ) : (
              <Save size={20} className="mr-2" />
            )}
            Guardar Cambios
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default UserProfile;