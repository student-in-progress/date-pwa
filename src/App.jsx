import { useState, useMemo } from 'react';
import { add, sub, format, parseISO, parse, differenceInMinutes } from 'date-fns';
import './App.css';

function App() {
  const [view, setView] = useState('date'); // 'date' or 'time'
  
  // --- Date Calculator State ---
  const [baseDate, setBaseDate] = useState('');
  const [operation, setOperation] = useState('add');
  const [duration, setDuration] = useState({ years: 0, months: 0, weeks: 0, days: 0 });

  // --- Weekly Time Card State ---
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [weekData, setWeekData] = useState(
    daysOfWeek.map(day => ({
      day,
      start: '09:00',
      end: '17:00',
      breakMins: 0,
      active: false 
    }))
  );

  // --- Date Logic ---
  const calculateDateResult = () => {
    if (!baseDate) return "Select a date";
    const dateObj = parseISO(baseDate);
    const resultDate = operation === 'add' ? add(dateObj, duration) : sub(dateObj, duration);
    return format(resultDate, 'PPPP');
  };

  // --- Weekly Logic ---
  const updateDay = (index, field, value) => {
    const newWeek = [...weekData];
    newWeek[index][field] = value;
    setWeekData(newWeek);
  };

  const totals = useMemo(() => {
    let totalMinutes = 0;
    weekData.forEach(day => {
      if (!day.active) return;
      const today = new Date();
      const start = parse(day.start, 'HH:mm', today);
      const end = parse(day.end, 'HH:mm', today);
      let diff = differenceInMinutes(end, start) - (parseInt(day.breakMins) || 0);
      if (diff < 0) diff += 1440; // Overnight shift
      totalMinutes += diff;
    });

    return {
      decimal: (totalMinutes / 60).toFixed(2),
      formatted: `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
    };
  }, [weekData]);

  return (
    <div className="app-viewport">
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <div className="main-layout">
        {/* Navigation Tabs */}
        <nav className="nav-tabs">
          <button 
            className={`tab-btn ${view === 'date' ? 'active' : ''}`} 
            onClick={() => setView('date')}
          >Date Calc</button>
          <button 
            className={`tab-btn ${view === 'time' ? 'active' : ''}`} 
            onClick={() => setView('time')}
          >Weekly Card</button>
        </nav>

        <main className="glass-card">
          {view === 'date' ? (
            <div className="fade-in">
              <h1 className="title">Date Calculator</h1>
              <div className="input-group">
                <label>Starting Date</label>
                <input type="date" className="glass-input" onChange={(e) => setBaseDate(e.target.value)} />
              </div>

              <div className="operation-toggle">
                <button className={`toggle-btn ${operation === 'add' ? 'active' : ''}`} onClick={() => setOperation('add')}>Add</button>
                <button className={`toggle-btn ${operation === 'sub' ? 'active' : ''}`} onClick={() => setOperation('sub')}>Subtract</button>
              </div>

              <div className="duration-grid">
                {['years', 'months', 'weeks', 'days'].map((unit) => (
                  <div className="field" key={unit}>
                    <label>{unit}</label>
                    <input 
                      type="number" 
                      placeholder="0" 
                      className="glass-input small" 
                      onChange={(e) => setDuration(prev => ({...prev, [unit]: parseInt(e.target.value) || 0}))} 
                    />
                  </div>
                ))}
              </div>

              <div className="result-section">
                <p className="days-label">Resulting Date</p>
                <h2 className="result-text">{calculateDateResult()}</h2>
              </div>
            </div>
          ) : (
            <div className="fade-in">
              <h1 className="title">Weekly Summary</h1>
              
              <div className="week-list">
                {weekData.map((day, idx) => (
                  <div key={day.day} className={`day-row ${day.active ? 'is-active' : ''}`}>
                    <div className="day-header">
                      <input 
                        type="checkbox" 
                        checked={day.active} 
                        onChange={(e) => updateDay(idx, 'active', e.target.checked)} 
                      />
                      <span className="day-name">{day.day}</span>
                    </div>

                    {day.active && (
                      <div className="day-inputs fade-in">
                        <input 
                          type="time" 
                          value={day.start} 
                          onChange={(e) => updateDay(idx, 'start', e.target.value)} 
                          className="glass-input mini" 
                        />
                        <span className="to-text">to</span>
                        <input 
                          type="time" 
                          value={day.end} 
                          onChange={(e) => updateDay(idx, 'end', e.target.value)} 
                          className="glass-input mini" 
                        />
                        <input 
                          type="number" 
                          placeholder="Brk" 
                          value={day.breakMins} 
                          onChange={(e) => updateDay(idx, 'breakMins', e.target.value)} 
                          className="glass-input mini break" 
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="total-bar">
                <div className="total-item">
                  <p className="days-label">Total Time</p>
                  <h2 className="total-val">{totals.formatted}</h2>
                </div>
                <div className="total-item">
                  <p className="days-label">Decimal</p>
                  <h2 className="total-val">{totals.decimal}</h2>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;