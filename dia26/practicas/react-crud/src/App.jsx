import React, { useState } from 'react';

// Ejemplo del componente estructurado con Tailwind
function App() {
  // ... acá tendrías tu lógica de estados (users, newUser, editingUser, etc.)

  return (
    <div class="min-h-screen bg-slate-50 py-10 px-4">
      <div class="mx-auto max-w-3xl">
        
        {/* Título Principal */}
        <h1 class="mb-8 text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Panel de Usuarios <span class="text-blue-600">(React CRUD)</span>
        </h1>

        {/* Sección Formulario */}
        <div class="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 class="mb-4 text-lg font-bold text-slate-800">
            {/* Cambiar dinámicamente si estás editando */}
            Agregar Nuevo Usuario
          </h2>
          
          <form class="space-y-4">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Nombre completo</label>
                <input 
                  type="text" 
                  placeholder="Ej. Juan Pérez" 
                  class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Correo electrónico</label>
                <input 
                  type="email" 
                  placeholder="ejemplo@correo.com" 
                  class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
            
            <div class="flex justify-end gap-2 pt-2">
              {/* Botón Guardar / Agregar */}
              <button 
                type="submit" 
                class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-95"
              >
                Agregar
              </button>
            </div>
          </form>
        </div>

        {/* Sección Listado */}
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 class="mb-6 text-xl font-bold text-slate-900">Listado de Usuarios</h2>
          
          {/* Contenedor de la lista */}
          <ul class="divide-y divide-slate-100">
            {/* Iteración de usuarios (ejemplo estático para que veas la facha) */}
            <li class="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between first:pt-0 last:pb-0">
              <div class="flex items-center gap-3">
                {/* Avatar minimalista */}
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                  LG
                </div>
                <div>
                  <h3 class="font-semibold text-slate-800">Leanne Graham</h3>
                  <p class="text-sm text-slate-500">Sincere@april.biz</p>
                </div>
              </div>
              
              {/* Botones de Acción */}
              <div class="flex items-center gap-2 self-end sm:self-auto">
                <button class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900">
                  Editar
                </button>
                <button class="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition-all hover:bg-red-100">
                  Eliminar
                </button>
              </div>
            </li>

            <li class="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between last:pb-0">
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                  EH
                </div>
                <div>
                  <h3 class="font-semibold text-slate-800">Ervin Howell</h3>
                  <p class="text-sm text-slate-500">Shanna@melissa.tv</p>
                </div>
              </div>
              <div class="flex items-center gap-2 self-end sm:self-auto">
                <button class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900">
                  Editar
                </button>
                <button class="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition-all hover:bg-red-100">
                  Eliminar
                </button>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default App;