import { useNavigate } from 'react-router';
import { User, Mail, Phone, MapPin, LogOut, Settings, Bell } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 pb-12 shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Mon Profil</h1>
        <p className="text-blue-200 text-sm">Informations agent</p>
      </div>

      <div className="p-4 space-y-4 -mt-8">
        {/* Profile Card */}
        <Card className="p-6 shadow-lg border-2 border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Herve madou</h2>
              <p className="text-sm text-gray-600">Agent technique</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-600 font-medium">Email</p>
                <p className="text-gray-900">h.madou@cirest.fr</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-600 font-medium">Téléphone</p>
                <p className="text-gray-900">+262 693 ** ** ** </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-600 font-medium">Région</p>
                <p className="text-gray-900">Saint-Benoit</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Settings */}
        <Card className="p-5 shadow-md border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Paramètres
          </h3>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 flex items-center gap-3">
              <Settings className="h-5 w-5 text-gray-600" />
              <div>
                <p className="font-semibold text-gray-900">Préférences</p>
                <p className="text-xs text-gray-600">Gérer vos paramètres</p>
              </div>
            </button>
            
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 flex items-center gap-3">
              <Bell className="h-5 w-5 text-gray-600" />
              <div>
                <p className="font-semibold text-gray-900">Notifications</p>
                <p className="text-xs text-gray-600">Configurer les alertes</p>
              </div>
            </button>
          </div>
        </Card>

        {/* Stats */}
        <Card className="p-5 shadow-md border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Statistiques
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
              <p className="text-2xl font-bold text-blue-900">24</p>
              <p className="text-xs text-blue-700 font-medium">Missions total</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg border border-green-200">
              <p className="text-2xl font-bold text-green-900">18</p>
              <p className="text-xs text-green-700 font-medium">Complétées</p>
            </div>
          </div>
        </Card>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          className="w-full h-12 bg-red-600 hover:bg-red-700 text-white text-base font-semibold shadow-lg"
        >
          <LogOut className="mr-2 h-5 w-5" />
          Se déconnecter
        </Button>

        <p className="text-center text-gray-500 text-xs pt-2">
          Version 1.0.0 • © 2026 Ambassador Ops
        </p>
      </div>
    </div>
  );
}
