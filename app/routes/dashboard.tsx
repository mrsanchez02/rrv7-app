import React from 'react'
import { Outlet } from 'react-router'

type Props = {}

const Dashboard = (props: Props) => {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  )
}

export default Dashboard