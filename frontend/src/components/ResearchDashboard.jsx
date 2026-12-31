import { researchMetrics } from '../researchMetrics'
import { translations } from '../translations'
import './ResearchDashboard.css'

export default function ResearchDashboard({ language }) {
  const text = translations[language].researchDashboard
  const { years, publications, citations, hIndex, i10Index } = researchMetrics
  const maxValue = Math.max(1, ...years.flatMap(entry => [entry.publications, entry.citations]))

  const rows = [
    { label: text.publications, total: publications },
    { label: text.citations, total: citations },
    { label: 'h-index', total: hIndex },
    { label: 'i10-index', total: i10Index },
  ]

  return (
    <section className="research-dashboard" aria-label={text.title}>
      <div className="research-dashboard-heading">
        <h3>{text.title}</h3>
      </div>

      <table className="research-metrics">
        <thead>
          <tr>
            <th scope="col">{text.metric}</th>
            <th scope="col">{text.total}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="research-chart-legend">
        <span><i className="research-bar-publications" />{text.publications}</span>
        <span><i className="research-bar-citations" />{text.citations}</span>
      </div>
      <div className="research-chart" role="img" aria-label={years.map(entry => `${entry.year}: ${entry.publications} ${text.publications}, ${entry.citations} ${text.citations}`).join(' · ')}>
        {years.map(entry => (
            <div className="research-chart-year" key={entry.year}>
              <div className="research-chart-bars">
                {['publications', 'citations'].map(metric => (
                  <div key={metric} className="research-chart-bar-slot" title={`${entry.year} – ${text[metric]}: ${entry[metric]}`}>
                    <span className="research-chart-value" style={{ bottom: `${entry[metric] / maxValue * 100}%` }}>{entry[metric]}</span>
                    <span className={`research-chart-bar research-bar-${metric}`} style={{ height: `${entry[metric] / maxValue * 100}%` }} />
                  </div>
                ))}
              </div>
              <span className="research-chart-year-label">{entry.year}</span>
            </div>
        ))}
      </div>
      <div className="research-dashboard-notes">
        <span>{text.sources}</span>
        <a href="https://scholar.google.com/citations?hl=en&user=1ZSe9jMAAAAJ&view_op=list_works&sortby=pubdate" target="_blank" rel="noopener noreferrer">Google Scholar</a>
        <span aria-hidden="true">·</span>
        <a href="https://openalex.org/authors/A5120582729" target="_blank" rel="noopener noreferrer">OpenAlex</a>
      </div>
    </section>
  )
}
