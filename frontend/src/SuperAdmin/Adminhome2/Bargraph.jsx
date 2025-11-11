import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register required components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarGraph = ({barGraph,selectedYear}) => {
  



  const transformData = (data) => {
    const dataByYear = {};
  
    data?.forEach(({ _id: { year, month }, tutorCount }) => {
      if (!dataByYear[year]) {
        dataByYear[year] = new Array(12).fill(0); // Initialize array with 12 months
      }
      dataByYear[year][month - 1] = tutorCount; // Populate month data (0-indexed)
    });
  
    return dataByYear;
  };


  const dataByYear = transformData(barGraph);

  const chartData = {
    labels: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    datasets: [
      {
        label: `Number of Teachers in ${selectedYear}`,
        data: dataByYear[selectedYear],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
    backgroundColor: 'rgba(54, 162, 235, 0.6)',
    borderColor: 'rgba(54, 162, 235, 1)',
    borderWidth: 1,
    barThickness: 20, // Adjust bar thickness
    maxBarThickness: 50, // Set the maximum bar thickness
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 5,
        },
      },
    },
  };
  return (
   
      <div className="max-w-screen-xl w-full mx-auto">
      <div
          className="relative bg-white shadow-lg rounded-lg p-6"
          style={{ height: '40%', width: '100%' }}
        >
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    
  );
};

export default BarGraph;
