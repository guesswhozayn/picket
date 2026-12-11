import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCandidates } from '../api';
import {
  Activity,
  ChevronDown, ChevronUp, ChevronRight,
  Clock, User,
} from 'lucide-react';
import { STAGES, ScoreBar, AgentLogDrawer, SortButton, sortCandidates } from './PipelineShared';

/* ── Candidate table row ────────────────────────────────────────────── */
function CandidateRow({ candidate, stage, index }) {
  const [expanded, setExpanded] = useState(false);
  const score = Math.round(candidate.synthetic_probability * 100);
  const hasLog = (candidate.agent_audit_trail && candidate.agent_audit_trail.length > 0) || candidate.pow_data;

  const submittedDate = candidate.createdAt || candidate.submitted_at;
  const submittedAt = submittedDate
    ? new Date(submittedDate).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
      })
    : '-';

  return (
    <>
      <tr
        onClick={() => hasLog && setExpanded(e => !e)}
        style={{
          cursor: hasLog ? 'pointer' : 'default',
          background: expanded ? 'var(--bg-surface)' : 'var(--bg)',
          transition: 'background 0.15s ease',
        }}
        onMouseEnter={e => {
          if (!expanded) e.currentTarget.style.background = 'var(--bg-hover)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = expanded ? 'var(--bg-surface)' : 'var(--bg)';
        }}
      >

        <td className="pl-4 pr-2 py-3 w-8">
          <div className="flex items-center justify-center w-5 h-5">
            {hasLog ? (
              <span style={{ color: 'var(--text-placeholder)' }}>
                {expanded
                  ? <ChevronDown size={13} />
                  : <ChevronRight size={13} />}
              </span>
            ) : (
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-placeholder)', fontFamily: 'var(--font-mono)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
          </div>
        </td>

        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0"
              style={{
                background: stage.accentBg,
                color: stage.accentText,
                boxShadow: 'var(--sh-ring-lt)',
              }}
            >
              {candidate.name?.charAt(0)?.toUpperCase() ?? <User size={12} />}
            </div>
            <div className="min-w-0">
              <p
                className="text-[13px] font-semibold truncate"
                style={{ letterSpacing: '-0.2px', color: 'var(--text-primary)' }}
              >
                {candidate.name}
              </p>
              <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                {candidate.email}
              </p>
            </div>
          </div>
        </td>

        <td className="px-4 py-3 hidden sm:table-cell">
          <ScoreBar score={score} />
        </td>

        <td
          className="px-4 py-3 hidden md:table-cell text-[12px]"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
        >
          {submittedAt}
        </td>

        <td className="px-4 py-3 hidden lg:table-cell">
          {hasLog ? (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{ background: 'var(--badge-neutral-bg)', color: 'var(--badge-neutral-text)' }}
            >
              <Clock size={10} />
              {candidate.agent_audit_trail.length}
            </span>
          ) : (
            <span className="text-[11px]" style={{ color: 'var(--text-placeholder)' }}>-</span>
          )}
        </td>

        <td className="pr-4 py-3 text-right w-6">
          {hasLog && (
            <span style={{ color: 'var(--text-placeholder)' }}>
              {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </span>
          )}
        </td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={6} style={{ padding: 0 }}>
            <AgentLogDrawer candidate={candidate} />
          </td>
        </tr>
      )}
    </>
  );
}

/* ── Stage section ─────────────────────────────────────────────────── */
function StageSection({ stage, candidates, sortKey, sortDir, onSort }) {
  const [collapsed, setCollapsed] = useState(false);
  const { Icon, animate } = stage;

  const sorted = sortCandidates(candidates, sortKey, sortDir);

  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ boxShadow: 'var(--sh-card)' }}
    >

      <button
        onClick={() => setCollapsed(c => !c)}
        className="w-full flex items-center justify-between px-4 py-3"
        style={{
          background: stage.accentBg,
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <div className="flex items-center gap-2.5">
          <Icon
            size={13}
            className={animate ? 'animate-pulse' : ''}
            style={{ color: stage.accentText }}
          />
          <span
            className="text-[11px] font-semibold uppercase"
            style={{
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.5px',
              color: stage.accentText,
            }}
          >
            {stage.label}
          </span>
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded-full"
            style={{ background: 'var(--badge-neutral-bg)', color: 'var(--badge-neutral-text)' }}
          >
            {candidates.length}
          </span>
        </div>
        <span style={{ color: stage.accentText }}>
          {collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>

      {!collapsed && (
        candidates.length === 0 ? (
          <div
            className="flex items-center justify-center py-8 text-[12px]"
            style={{ color: 'var(--text-placeholder)', background: 'var(--bg)' }}
          >
            No applicants in this stage
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ boxShadow: 'var(--sh-div-t)', background: 'var(--bg-surface)' }}>
                  <th className="pl-4 pr-2 py-2 w-8" />
                  <th className="px-4 py-2 text-left">
                    <SortButton label="Candidate" colKey="name" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  </th>
                  <th className="px-4 py-2 text-left hidden sm:table-cell" title="Chance this resume was written by AI (lower is better)">
                    <SortButton label="Risk" colKey="score" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  </th>
                  <th className="px-4 py-2 text-left hidden md:table-cell">
                    <SortButton label="Submitted" colKey="date" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  </th>
                  <th className="px-4 py-2 text-left hidden lg:table-cell">
                    <span
                      className="text-[11px] font-medium uppercase"
                      style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.4px', color: 'var(--text-muted)' }}
                    >
                      Notes
                    </span>
                  </th>
                  <th className="pr-4 py-2 w-6" />
                </tr>
              </thead>
              <tbody>
                {sorted.map((candidate, i) => (
                  <React.Fragment key={candidate._id}>
                    <CandidateRow
                      candidate={candidate}
                      stage={stage}
                      index={i}
                    />

                    {i < sorted.length - 1 && (
                      <tr aria-hidden="true">
                        <td
                          colSpan={6}
                          style={{ height: 0, padding: 0, boxShadow: 'var(--sh-div-t)' }}
                        />
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}

/* ── Main pipeline table ────────────────────────────────────────────── */
export default function PipelineTable({ socket, projectId }) {
  const { data: candidates, isLoading, error, refetch } = useQuery({
    queryKey: ['candidates', projectId],
    queryFn: () => fetchCandidates(projectId),
  });

  const [sortKey, setSortKey] = useState('score');
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  useEffect(() => {
    if (!socket) return;
    socket.on('candidate_updated', refetch);
    return () => socket.off('candidate_updated', refetch);
  }, [socket, refetch]);

  if (isLoading) return (
    <div
      className="flex items-center justify-center py-16 text-[13px]"
      style={{ color: 'var(--text-muted)' }}
    >
      <Activity size={14} className="animate-pulse mr-2" />
      Loading applicants…
    </div>
  );

  if (error) return (
    <div
      className="flex items-center justify-center py-16 text-[13px]"
      style={{ color: 'var(--badge-red-text)' }}
    >
      Failed to load candidates
    </div>
  );

  const stagesWithData = STAGES.map(stage => ({
    stage,
    candidates: candidates?.filter(c => c.pipeline_status === stage.id) ?? [],
  }));

  // Only render stages that have candidates, but always show all stages
  return (
    <div className="flex flex-col gap-3">
      {stagesWithData.map(({ stage, candidates: stageCandidates }) => (
        <StageSection
          key={stage.id}
          stage={stage}
          candidates={stageCandidates}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
        />
      ))}
    </div>
  );
}
