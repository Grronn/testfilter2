import type { Plot } from "../filters/types";
import type { Summary } from "../../mock/mockData";

type SummaryCardProps = {
  summary: Summary;
  plots: Plot[];
};

export function SummaryCard({ summary, plots }: SummaryCardProps) {
  const summaryPlots = plots.filter((plot) => summary.plotIds.includes(plot.id));

  return (
    <article className="summary-card">
      <div className="summary-card-header">
        <div>
          <div className="temperature">{summary.temperature}</div>
          <div className="date">сводка от {summary.date}</div>
        </div>

        <div className="summary-meta">
          <div>
            <span>заказчик</span>
            <strong>{summary.customer}</strong>
          </div>

          <div>
            <span>подрядчик</span>
            <strong>{summary.contractor}</strong>
          </div>
        </div>
      </div>

      <h3>{summary.title}</h3>

      <div className="summary-tags">
        {summaryPlots.map((plot) => (
          <span key={plot.id}>{plot.name}</span>
        ))}
      </div>

      <p className="summary-description">
        Полная подготовка оборудования. Смотка каналов. Остаток работ. Здесь пока заглушка,
        но потом сюда можно подставить реальные данные с сервера.
      </p>

      <div className="summary-progress">
        <div>
          <span>по проекту</span>
          <strong>41%</strong>
        </div>

        <div>
          <span>в сезоне</span>
          <strong>61%</strong>
        </div>

        <div>
          <span>БП года</span>
          <strong>53%</strong>
        </div>
      </div>
    </article>
  );
}
