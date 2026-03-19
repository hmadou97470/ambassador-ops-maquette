import { useNavigate } from 'react-router';
import { Search, MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { useState } from 'react';

export type MissionStatus = 'pending' | 'in-progress' | 'completed';

export interface Mission {
  id: string;
  name: string;
  address: string;
  status: MissionStatus;
  date: string;
}

// Mock data mis à jour avec les localisations de l'Est
const mockMissions: Mission[] = [
  {
    id: '1',
    name: 'Installation antenne - Secteur Bras-Fusil',
    address: '12 Rue des Calebassiers, 97470 Saint-Benoît',
    status: 'pending',
    date: '2026-03-09',
  },
  {
    id: '2',
    name: 'Maintenance équipement - Chemin Lagourgue',
    address: '450 Avenue de la République, 97440 Saint-André',
    status: 'in-progress',
    date: '2026-03-09',
  },
  {
    id: '3',
    name: 'Vérification réseau - Hell-Bourg',
    address: '8 Rue du Général de Gaulle, 97433 Salazie',
    status: 'completed',
    date: '2026-03-08',
  },
  {
    id: '4',
    name: 'Intervention technique - Grand Îlet',
    address: '23 Route de Salazie, 97433 Salazie',
    status: 'pending',
    date: '2026-03-09',
  },
  {
    id: '5',
    name: 'Configuration Point Wi-Fi - Petit Bazar',
    address: '56 Rue de la Communauté, 97440 Saint-André',
    status: 'in-progress',
    date: '2026-03-09',
  },
  {
    id: '6',
    name: 'Diagnostic Réseau - Sainte-Anne',
    address: '11 Route Nationale 2, 97437 Saint-Benoît',
    status: 'completed',
    date: '2026-03-07',
  },
];
const getStatusConfig = (status: MissionStatus) => {
  switch (status) {
    case 'pending':
      return { label: 'En attente', color: 'bg-orange-500 hover:bg-orange-600 text-white border-orange-500' };
    case 'in-progress':
      return { label: 'En cours', color: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600' };
    case 'completed':
      return { label: 'Terminé', color: 'bg-green-600 hover:bg-green-700 text-white border-green-600' };
  }
};

export function MissionList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMissions = mockMissions.filter((mission) =>
    mission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mission.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 pb-8 shadow-lg sticky top-0 z-10">
        <h1 className="text-2xl font-bold mb-4">Mes Missions</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Rechercher une mission..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base bg-white border-2 border-blue-700 focus:border-white"
          />
        </div>
      </div>

      {/* Mission Cards */}
      <div className="p-4 space-y-3 -mt-4">
        {filteredMissions.map((mission) => {
          const statusConfig = getStatusConfig(mission.status);
          
          return (
            <Card
              key={mission.id}
              onClick={() => navigate(`/missions/${mission.id}`)}
              className="p-4 shadow-md border-2 border-gray-200 hover:border-blue-500 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-base font-bold text-gray-900 flex-1 pr-2">
                  {mission.name}
                </h3>
                <Badge className={`${statusConfig.color} font-semibold px-3 py-1 text-xs border-2`}>
                  {statusConfig.label}
                </Badge>
              </div>

              <div className="flex items-start gap-2 text-sm text-gray-700">
                <MapPin className="h-4 w-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <p className="leading-tight">{mission.address}</p>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  Date : {new Date(mission.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </Card>
          );
        })}

        {filteredMissions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">Aucune mission trouvée</p>
          </div>
        )}
      </div>
    </div>
  );
}
