import React from 'react';


import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

const colors = ['#0088FE', '#FFBB28', '#00C49F', '#FF8042', '#FF6384', '#36A2EB'];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}
    C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
    ${x + width / 2},${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height}
    Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} fill={fill} />;
};





const Charts = ({bookings}) => {
    
 const data = Array.isArray(bookings) ? bookings : [bookings];


const chartWidth = Math.max(data.length *120, 500);
 
 
  

    return (
        <div  style={{ width: '100%', overflowX: 'auto' }}>

          <div className='flex justify-center items-center text-center' style={{ width: `${chartWidth}px`, minWidth: '100%' }}>
            <BarChart className=''
        width={chartWidth}
        height={400}
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
      >
        <CartesianGrid className='' strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12 }}
          interval={0}
          angle={0}
          tickLine={false}
          axisLine={false}
        />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value) => `৳${value}`} />
        <Bar
          dataKey="consultation_fee"
          shape={<TriangleBar />}
          label={{ position: 'top', fontSize: 12 }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
            </BarChart>
          </div>
            
        </div>
    );
};

export default Charts;