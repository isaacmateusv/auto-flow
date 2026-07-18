import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Clientes from '../pages/Clientes'
import Configuracoes from '../pages/Configuracoes'
import Estoque from '../pages/Estoque'
import OrdensServico from '../pages/OrdensServico'
import Perfil from '../pages/Perfil'
import Usuarios from '../pages/Usuarios'
import Veiculos from '../pages/Veiculos'

export default function AppRoutes() {
  return (
    <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/clientes' element={<Clientes />} />
        <Route path='/configuracoes' element={<Configuracoes />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/estoque' element={<Estoque />} />
        <Route path='/ondens-servico' element={<OrdensServico />} />
        <Route path='/perfil' element={<Perfil />} />
        <Route path='/usuarios' element={<Usuarios />} />
        <Route path='/veiculos' element={<Veiculos />} />
    </Routes>
  )
}

