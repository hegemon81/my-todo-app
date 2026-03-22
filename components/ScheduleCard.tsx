'use client';

import { Trash2, Edit2, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface Schedule {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  color: string;
}

interface ScheduleCardProps {
  schedule: Schedule;
  onDelete: (id: string) => void;
  onEdit: (schedule: Schedule) => void;
}

export default function ScheduleCard({ schedule, onDelete, onEdit }: ScheduleCardProps) {
  const startDate = new Date(schedule.start_time);
  const endDate = new Date(schedule.end_time);

  return (
    <div className="glass-card glass" style={{ padding: '1.5rem', marginBottom: '1rem', borderLeft: `6px solid ${schedule.color}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>{schedule.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: '1.4' }}>{schedule.description}</p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: '#cbd5e1' }}>
              <Calendar size={14} />
              <span>{format(startDate, 'yyyy년 MM월 dd일', { locale: ko })}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: '#cbd5e1' }}>
              <Clock size={14} />
              <span>
                {format(startDate, 'HH:mm')} ~ {format(endDate, 'HH:mm')}
              </span>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => onEdit(schedule)}
            style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0.6rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#94a3b8' }}
            title="수정"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => onDelete(schedule.id)}
            style={{ background: 'rgba(244,63,94,0.1)', border: 'none', padding: '0.6rem', borderRadius: '0.5rem', cursor: 'pointer', color: 'var(--accent)' }}
            title="삭제"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
