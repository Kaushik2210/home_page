import React from 'react';

const Schedule = () => {
  const days = [
    {
      date: 'JANUARY 17',
      events: [
        { time: '9:00 am', title: 'Opening' },
        { time: '2:00 pm', title: 'Workshop' },
        { time: '7:00 pm', title: 'Evening Service' },
      ],
    },
    {
      date: 'JANUARY 18',
      events: [
        { time: '7:00 am', title: 'Breakfast' },
        { time: '9:00 am', title: 'Bible Study' },
        { time: '12:30 pm', title: 'Fellowship' },
      ],
    },
    {
      date: 'JANUARY 19',
      events: [
        { time: '7:00 am', title: 'Prayer Meeting' },
        { time: '9:00 am', title: 'Guest Speaker' },
        { time: '11:30 am', title: 'Closing Remarks' },
      ],
    },
  ];

  return (
    <div id="schedule" className="bg-[#E8D4C1] py-20 px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-[#C8644C] text-5xl font-serif mb-16">Schedule</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {days.map((day, index) => (
            <div key={index} className="flex flex-col items-center">
              <h3 className="text-[#3E2F26] text-3xl font-serif mb-8">{day.date}</h3>
              
              <div className="w-full space-y-6">
                {day.events.map((event, i) => (
                  <div key={i} className="border-b border-[#3E2F26]/30 pb-4 last:border-b-0">
                    <p className="text-[#3E2F26] text-lg font-medium">{event.time}</p>
                    <p className="text-[#3E2F26] text-xl font-serif">{event.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
