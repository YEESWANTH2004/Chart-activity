import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";


ChartJS.register(ArcElement, Tooltip, Legend);

interface Props{
  data : { activity: string; hours: number }[];
  
}

const TimeChart = ({data}:Props) => {

  const chartData = {
    labels: data.map(item => item.activity),
    datasets: [
      {
        label: 'Hours Spent',
        data: data.map(item => item.hours),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };
  
  return <div>
    <Pie data={chartData} />
    <div className="text-center mt-4">
      <h2 className="text-xl font-semibold">Time Spent on Activities</h2>
    </div>
  </div>;
};

export default TimeChart;
