import { useState } from 'react';
import { RefreshCw, CheckCircle2, Clock, Wifi, WifiOff } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function Dashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    // Simulate sync process
    setTimeout(() => {
      setSyncing(false);
    }, 2000);
  };

  const stats = [
    { label: 'Total des missions', value: '24', icon: Clock, color: 'bg-blue-100 text-blue-700' },
    { label: 'Missions terminées', value: '18', icon: CheckCircle2, color: 'bg-green-100 text-green-700' },
    { label: 'En cours', value: '6', icon: Clock, color: 'bg-orange-100 text-orange-700' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 pb-8 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">AMBASSADOR OPS</h1>
            <p className="text-blue-200 text-sm">Tableau de bord</p>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${
            isOnline ? 'bg-green-500' : 'bg-red-500'
          }`}>
            {isOnline ? (
              <>
                <Wifi className="h-4 w-4" />
                <span>En ligne</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4" />
                <span>Hors-ligne</span>
              </>
            )}
          </div>
        </div>

        <div className="text-sm text-blue-200">
          Lundi, 9 Mars 2026
        </div>
      </div>

      <div className="p-4 space-y-6 -mt-4">
        {/* Stats Cards */}
        <div className="space-y-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-4 shadow-md border-2 border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Sync Button */}
        <Card className="p-5 shadow-lg border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Synchronisation
            </h3>
            <p className="text-sm text-gray-600">
              Synchronisez vos données avec le serveur
            </p>
          </div>
          
          <Button
            onClick={handleSync}
            disabled={syncing || !isOnline}
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg disabled:bg-gray-400"
          >
            <RefreshCw className={`mr-2 h-5 w-5 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Synchronisation...' : 'Synchroniser les données'}
          </Button>

          <p className="text-xs text-gray-500 mt-3 text-center">
            Dernière synchro : Il y a 5 minutes
          </p>
        </Card>

        {/* Quick Actions */}
        <Card className="p-5 shadow-md border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Actions rapides
          </h3>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
              <p className="font-semibold text-gray-900">Nouvelle mission</p>
              <p className="text-xs text-gray-600">Créer une mission manuelle</p>
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
              <p className="font-semibold text-gray-900">Rapport quotidien</p>
              <p className="text-xs text-gray-600">Consulter le résumé du jour</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
