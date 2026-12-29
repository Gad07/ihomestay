export default function HomestayRateTable({ rows = [] }) {
  return (
    <div className="ts-rate-table-wrap">
      <table className="ts-rate-table">
        <thead>
          <tr>
            <th>Room Type</th>
            <th>Meal Plan</th>
            <th>Weekly</th>
            <th>4 Weeks</th>
            <th>Extra Day</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.room}-${r.meals}`}>
              <td><strong>{r.room}</strong></td>
              <td>{r.meals}</td>
              <td className="tabular">{r.weekly} CAD</td>
              <td className="tabular"><strong>{r.fourWeeks} CAD</strong></td>
              <td className="tabular">{r.extraDay} CAD</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
