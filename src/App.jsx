import { useState } from 'react'

import './App.css'



function App() {
  const [count, setCount] = useState(0)

  const [tasks, setTasks] = useState([]);

  const [startD, setStartD] = useState();


  function submitted(formData) {
    let task = {
      taskName: formData.get('tname'),
      startTime: formData.get('stime'),
      endTime: formData.get('etime'),
      description: formData.get('desc'),
    }
    setTasks(prevTasks => [...prevTasks, task]);

    const start = new Date(formData.get('stime'));
    const end = new Date(formData.get('etime'));
    const diffMs = end - start;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const formattedMinutes = String(diffMinutes).padStart(2, '0');

    setCount(prev => prev + diffMs);
  }

  function handleStartDate(e) {
    setStartD(e.target.value);
  }
  return (
    <>
      <h6>Total hours is:{
        Math.floor(count / (1000 * 60 * 60)) + ":" +
        String(Math.floor((count % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0')
      }</h6>
      <h1>Time Sheet </h1>
      <form action={submitted}>
        <div className="formcont">
          <div className="form-cont1">
            <div className="formitems">
              <label htmlFor="taskname">Enter your Task Name:</label>
              <input type="text" name="tname" id="taskname" required />
            </div>
            <div className="formitems">
              <label htmlFor="description">What did you did:</label>
              <input type="text" name="desc" id="description" />
            </div>
          </div>

          <div className="form-cont2">
            <div className="formitems">
              <label htmlFor="startTime">Select start time</label>
              <input type="datetime-local" name="stime" id="startTie" onChange={handleStartDate} required />
            </div>
            <div className="formitems">
              <label htmlFor="endTime">Select end time</label>
              <input type="datetime-local" name='etime' id="endTime" min={startD} disabled={!startD} required />
            </div>
          </div>
        </div>

        <button type="submit" style={{ width: "100px" }}> Add</button>
      </form>



      <div >
        <table className='taskTable'>
          <thead id='taskHeader'>
            <tr>
              <th>Task Name:</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Description:</th>
              <th>Total Hours worked</th>
            </tr>

          </thead>
          <tbody>
            {tasks.map((t, index) => {
              const start = new Date(t['startTime']);
              const end = new Date(t['endTime']);
              const diffMs = end - start;
              const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
              const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
              const formattedMinutes = String(diffMinutes).padStart(2, '0');


              return (
                <tr id={index}>
                  <td>{t['taskName']}</td>
                  <td>{t['startTime']}</td>
                  <td>{t['endTime']}</td>
                  <td>{t['description']}</td>
                  <td>{diffHours + ":" + formattedMinutes}</td>
                </tr>
              )
            })}
          </tbody>
        </table>

      </div>
    </>
  )
}

export default App
