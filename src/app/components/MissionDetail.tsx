import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Calendar, Save, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import type { Mission, MissionStatus } from './MissionList';

// Mock data - in real app would fetch based on ID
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

export function MissionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const mission = mockMissions.find((m) => m.id === id);
  const [status, setStatus] = useState<MissionStatus>(mission?.status || 'pending');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  if (!mission) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Mission non trouvée</p>
      </div>
    );
  }

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      navigate('/missions');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 pb-8 shadow-lg sticky top-0 z-10">
        <button
          onClick={() => navigate('/missions')}
          className="flex items-center gap-2 mb-4 hover:text-blue-200 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Retour</span>
        </button>
        
        <h1 className="text-xl font-bold mb-2">Détail de la Mission</h1>
        <p className="text-blue-200 text-sm">Mission #{mission.id}</p>
      </div>

      <div className="p-4 space-y-4 -mt-4">
        {/* Mission Info Card */}
        <Card className="p-5 shadow-lg border-2 border-gray-200">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-bold text-gray-900 flex-1">
              {mission.name}
            </h2>
            <Badge className={`${getStatusConfig(mission.status).color} font-semibold px-3 py-1 border-2`}>
              {getStatusConfig(mission.status).label}
            </Badge>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-600 mb-0.5">Adresse</p>
                <p className="text-sm text-gray-900">{mission.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-600 mb-0.5">Date planifiée</p>
                <p className="text-sm text-gray-900">
                  {new Date(mission.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Update Form */}
        <Card className="p-5 shadow-lg border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Mise à jour de la mission
          </h3>

          <div className="space-y-5">
            {/* Status Selection */}
            <div className="space-y-2">
              <Label className="text-gray-900 font-semibold text-sm">
                Statut de la mission
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {(['pending', 'in-progress', 'completed'] as MissionStatus[]).map((s) => {
                  const config = getStatusConfig(s);
                  return (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      className={`p-3 rounded-lg border-2 font-semibold text-xs transition-all ${
                        status === s
                          ? config.color
                          : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {config.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-gray-900 font-semibold text-sm">
                Note de rapport
              </Label>
              <Textarea
                id="notes"
                placeholder="Ajoutez vos observations, résultats de l'intervention, problèmes rencontrés..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={6}
                className="resize-none text-base border-2 border-gray-300 focus:border-blue-600"
              />
              <p className="text-xs text-gray-500">
                {notes.length} caractères
              </p>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={saved}
          className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg disabled:bg-green-600"
        >
          {saved ? (
            <>
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Enregistré !
            </>
          ) : (
            <>
              <Save className="mr-2 h-5 w-5" />
              Enregistrer les modifications
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
