import { useState } from 'react';
import { GroupPill } from './GroupPill';
import { getTeamSummaries } from '../data/mockTeams';

export function TeamGroupDemo() {
  const [selectedTeams, setSelectedTeams] = useState(getTeamSummaries());

  const handleRemoveTeam = (teamId: string) => {
    setSelectedTeams(teams => teams.filter(team => team.id !== teamId));
  };

  const handleAddAllTeams = () => {
    setSelectedTeams(getTeamSummaries());
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)] mb-2">Team Groups Demo</h2>
        <p className="text-[color:var(--color-muted-foreground)] mb-4">
          Selected teams with their member counts. Click the X to remove a team.
        </p>
        
        {selectedTeams.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-[color:var(--color-muted-foreground)] mb-4">No teams selected</p>
            <button
              onClick={handleAddAllTeams}
              className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded hover:bg-[color:var(--color-brand-hover)] transition-colors"
            >
              Add All Teams
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-3 mb-4">
              {selectedTeams.map(team => (
                <GroupPill
                  key={team.id}
                  label={team.name}
                  userCount={team.userCount}
                  onRemove={() => handleRemoveTeam(team.id)}
                />
              ))}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-[color:var(--color-muted-foreground)]">
              <span>Total teams: {selectedTeams.length}</span>
              <span>•</span>
              <span>
                Total members: {selectedTeams.reduce((sum, team) => sum + team.userCount, 0)}
              </span>
              <button
                onClick={handleAddAllTeams}
                className="text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] underline"
              >
                Reset all teams
              </button>
            </div>
          </>
        )}
      </div>

      {/* Team Details */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)] mb-4">Team Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getTeamSummaries().map(team => (
            <div key={team.id} className="border border-[color:var(--color-border)] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)]">{team.name}</h4>
                <span className="text-sm text-[color:var(--color-muted-foreground)]">{team.userCount} members</span>
              </div>
              <p className="text-sm text-[color:var(--color-muted-foreground)]">{team.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}