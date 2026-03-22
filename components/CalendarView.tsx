'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import ScheduleCard from './ScheduleCard';
import AddScheduleModal from './AddScheduleModal';
import { Plus, Loader2, Calendar as CalendarIcon, List } from 'lucide-react';

export default function CalendarView() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<any>(null);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  useEffect(() => {
    const isConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (isConfigured) {
      fetchSchedules();
    } else {
      setIsLoading(false);
    }
  }, []);

  const isConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  async function fetchSchedules() {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('schedules')
        .select('*')
        .order('start_time', { ascending: true });

      if (error) {
        console.error('스케줄을 가져오는 중 오류 발생:', error);
      } else {
        setSchedules(data || []);
      }
    } catch (err) {
      console.error('Supabase 연결 에러:', err);
    } finally {
      setIsLoading(false);
    }
  }


  async function handleSaveSchedule(formData: any) {
    if (editingSchedule) {
      const { error } = await supabase
        .from('schedules')
        .update(formData)
        .eq('id', editingSchedule.id);
      
      if (error) alert('수정 중 오류가 발생했습니다.');
    } else {
      const { error } = await supabase
        .from('schedules')
        .insert([formData]);
      
      if (error) alert('추가 중 오류가 발생했습니다.');
    }
    
    fetchSchedules();
    setEditingSchedule(null);
  }

  async function handleDeleteSchedule(id: string) {
    if (confirm('정말 이 일정을 삭제하시겠습니까?')) {
      const { error } = await supabase
        .from('schedules')
        .delete()
        .eq('id', id);
      
      if (error) alert('삭제 중 오류가 발생했습니다.');
      fetchSchedules();
    }
  }

  function handleEditClick(schedule: any) {
    setEditingSchedule(schedule);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="header">
        <div>
          <h1 className="title">내 스마트 플래너</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem' }}>오늘의 일정을 관리하고 생산성을 높이세요.</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditingSchedule(null); setIsModalOpen(true); }}>
          <Plus size={20} />
          <span>새 일정 추가</span>
        </button>
      </div>

      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
        <button 
          onClick={() => setView('list')}
          style={{ 
            background: view === 'list' ? 'rgba(255,255,255,0.1)' : 'transparent',
            border: 'none', padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#fff' 
          }}
        >
          <List size={20} />
        </button>
        <button 
          onClick={() => setView('calendar')}
          style={{ 
            background: view === 'calendar' ? 'rgba(255,255,255,0.1)' : 'transparent',
            border: 'none', padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#fff' 
          }}
        >
          <CalendarIcon size={20} />
        </button>
      </div>

      {!isConfigured && (
        <div className="glass" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '6px solid var(--accent)', background: 'rgba(244,63,94,0.1)' }}>
          <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>⚠️ Supabase 설정이 필요합니다</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
            프로젝트 루트에 <code>.env.local</code> 파일을 생성하고 Supabase API 정보를 입력해 주세요.<br />
            설정 방법은 <code>walkthrough.md</code> 파일을 참고하세요.
          </p>
        </div>
      )}

      {isLoading ? (

        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" size={40} color="var(--primary)" />
        </div>
      ) : schedules.length === 0 ? (
        <div className="glass" style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>등록된 일정이 없습니다. 첫 번째 일정을 추가해 보세요!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {schedules.map((schedule) => (
            <ScheduleCard 
              key={schedule.id} 
              schedule={schedule} 
              onDelete={handleDeleteSchedule}
              onEdit={handleEditClick}
            />
          ))}
        </div>
      )}

      <AddScheduleModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSchedule}
        initialData={editingSchedule}
      />
    </div>
  );
}
