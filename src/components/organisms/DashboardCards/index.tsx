import React from "react";
import "./styles.css";
import { FaRecycle, FaClipboardList, FaClock, FaTruck } from "react-icons/fa";

interface DashboardCardsProps {
  perfil: "residencial" | "coletor";
  solicitacoesCount: number;
  concluidasCount: number;
  pendentesCount: number;
}

const DashboardCards: React.FC<DashboardCardsProps> = ({
  perfil,
  solicitacoesCount,
  concluidasCount,
  pendentesCount,
}) => {
  const cards =
    perfil === "residencial"
      ? [
          {
            title: "Minhas Solicitações",
            value: solicitacoesCount,
            icon: <FaClipboardList />,
            color: "var(--color-primary)",
          },
          {
            title: "Solicitações Concluídas",
            value: concluidasCount,
            icon: <FaRecycle />,
            color: "var(--success-light)",
          },
          {
            title: "Solicitações Pendentes",
            value: pendentesCount,
            icon: <FaClock />,
            color: "var(--warning-light)",
          },
        ]
      : [
          {
            title: "Coletas Totais",
            value: solicitacoesCount,
            icon: <FaTruck />,
            color: "var(--color-primary)",
          },
          {
            title: "Coletas Concluídas",
            value: concluidasCount,
            icon: <FaRecycle />,
            color: "var(--success-light)",
          },
          {
            title: "Coletas Pendentes",
            value: pendentesCount,
            icon: <FaClock />,
            color: "var(--warning-light)",
          },
        ];

  return (
    <section className="dashboard-cards">
      {cards.map((card, index) => (
        <div className="dashboard-card" key={index}>
          <div className="dashboard-card-icon" style={{ color: card.color }}>
            {card.icon}
          </div>
          <div className="dashboard-card-content">
            <h4 className="dashboard-card-title">{card.title}</h4>
            <p className="dashboard-card-value">{card.value}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default DashboardCards;