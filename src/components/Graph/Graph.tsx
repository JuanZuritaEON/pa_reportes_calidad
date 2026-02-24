import { memo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, DefaultLegendContentProps, LineProps } from 'recharts';
import { Capsule, Typography } from '..';
import './Graph.css'

interface GraphProps extends LineProps {
  personType: string;
}


const Graph = (props: GraphProps) => {
  const { data, style, name, personType } = props
  
  const renderLegend = (props: DefaultLegendContentProps) => {
    const { payload } = props;
    if (!payload) return <></>
    return (
      <Capsule classNames='legendWrapper'>
        <span>Periodo | </span>
        {
          payload.map((value, index) => {
            return (
              <Capsule key={`item-${index}`} classNames={`legendValuesWrap legendColor${value.dataKey === 'pf' ? '1' : '2'}`}>
                <span className='legendCircle'></span>
                <span>{value.dataKey === 'pf' ? 'Persona Física' : 'Persona Moral'}</span>
              </Capsule>
            )
          })
        }
      </Capsule>
    )
  }

  return (
    <>
      <Typography typo={name} variant='bold' classNames='title_graph'/>
      <LineChart
        style={{ aspectRatio: 1, ...style }}
        className='graph_no'
        responsive
        data={data}
        margin={{
          top: 0,
          right: 10,
          left: 10,
          bottom: 15,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis width="auto" />
        <Tooltip />
        <Legend
          id='x_label'
          content={renderLegend}
          wrapperStyle={{left: '35%', bottom: '-10px'}}
        />
        <Legend
          id='y_label'
          content={<>Conteo</>}
          wrapperStyle={{width: 0, left: '-2px', bottom: '40%', transform: 'rotate(-90deg)'}}
        />
        {(personType === '1' || personType === '3') && <Line type="monotone" dataKey="pf" stroke="#8884d8" activeDot={{ r: 6 }} />}
        {(personType === '2' || personType === '3') && <Line type="monotone" dataKey="pm" stroke="#82ca9d" activeDot={{ r: 6 }} />}
      </LineChart>
    </>
  )
}

export default memo(Graph)