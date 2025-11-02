import React from "react";
import "./styles.css";

interface DashboardCardProps {
    title: string;
    value: number | string;
    icon: React.ReactNode;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
    title,
    value,
    icon
}) => {
    return (
        <div className="dashboard-card">
            <div className="dashboard-card-icon">{icon}</div>
            <div className="dashboard-card-content">
                <h4>{title}</h4>
                <p>{value}</p>
            </div>
        </div>
    );
};
