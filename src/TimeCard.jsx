import { useState, useEffect } from 'react';
import { differenceInMinutes, parse, format } from 'date-fns';

export default function TimeCard() {
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [breakMinutes, setBreakMinutes] = useState(0);

  const calculateTotal = () => {
    const today = new Date();
    const start = parse(startTime, 'HH:mm', today);
    const end = parse(endTime, 'HH:mm', today);
    
    let diff = differenceInMinutes(end, start) - breakMinutes;
    if (diff < 0) diff += 1440; // Handles overnight shifts

    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    const decimal = (diff / 60).toFixed(2);

    return { hours, mins, decimal };
  };

  const { hours, mins, decimal } = calculateTotal();

  return (
    <div className="glass-card">
      <h1 className="title">Time Card</h1>
      
      <div className="duration-grid">
        <div className="field">
          <label>Clock In</label>
          <input type="time" className="glass-input" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>
        <div className="field">
          <label>Clock Out</label>
          <input type="time" className="glass-input" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>
      </div>

      <div className="input-group" style={{ marginTop: '1rem' }}>
        <label>Break (Minutes)</label>
        <input type="number" className="glass-input" value={breakMinutes} onChange={(e) => setBreakMinutes(e.target.value)} placeholder="0" />
      </div>

      <div className="result-section">
        <h2 className="days-number">{hours}<span style={{fontSize: '2rem'}}>h</span> {mins}<span style={{fontSize: '2rem'}}>m</span></h2>
        <p className="days-label">{decimal} Decimal Hours</p>
      </div>
    </div>
  );
}