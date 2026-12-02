'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { AlmacenConsultaRango, AlmacenCorte, AlmacenCorteDetalle, AlmacenDevoluciones, AlmacenExistencia } from '@/types/almacen';

/**
 * Almacén (0026, 0027 y 0029) — consultas del módulo, todas de solo lectura.
 * Lo que se ve sale de una ruta: un corte cargado (/almacen/cortes/:id) o una
 * consulta a otra fecha y hora (/almacen/consultas/AAAA-MM-DDTHH:MM, que el api
 * calcula al momento). Ninguno cambia una vez que existe (si piden cambios se
 * carga otro corte u otra base), así que no hace falta volver a pedirlo
 * seguido. `ubicacion` es la clave de un almacén o el nombre de un grupo;
 * vacía, todo el corte.
 */
export const almacenKeys = {
  all: ['almacen'] as const,
  cortes: ['almacen', 'cortes'] as const,
  rango: ['almacen', 'consultas'] as const,
  corte: (ruta: string | null, ubicacion: string) => ['almacen', 'corte', ruta, ubicacion] as const,
  existencias: (ruta: string | null, ubicacion: string) => ['almacen', 'existencias', ruta, ubicacion] as const,
  devoluciones: (ruta: string | null) => ['almacen', 'devoluciones', ruta] as const,
};

const CINCO_MINUTOS = 5 * 60 * 1000;
const filtro = (ubicacion: string) => (ubicacion ? `?ubicacion=${encodeURIComponent(ubicacion)}` : '');

/** La ruta de un corte cargado. */
export const rutaCorte = (id: string) => `/almacen/cortes/${id}`;
/** La ruta de una consulta: 'AAAA-MM-DDTHH:MM'. */
export const rutaConsulta = (corte: string) => `/almacen/consultas/${corte}`;

export function useAlmacenCortes() {
  return useQuery({
    queryKey: almacenKeys.cortes,
    queryFn: () => api.get<AlmacenCorte[]>('/almacen/cortes'),
    staleTime: CINCO_MINUTOS,
  });
}

/** De qué fecha a qué fecha se puede consultar (la lectura de Maximo cargada). */
export function useAlmacenConsultaRango() {
  return useQuery({
    queryKey: almacenKeys.rango,
    queryFn: () => api.get<AlmacenConsultaRango>('/almacen/consultas'),
    staleTime: CINCO_MINUTOS,
  });
}

export function useAlmacenCorte(ruta: string | null, ubicacion = '') {
  return useQuery({
    queryKey: almacenKeys.corte(ruta, ubicacion),
    queryFn: () => api.get<AlmacenCorteDetalle>(`${ruta}${filtro(ubicacion)}`),
    enabled: !!ruta,
    staleTime: CINCO_MINUTOS,
    placeholderData: (anterior) => anterior,
  });
}

export function useAlmacenExistencias(ruta: string | null, ubicacion = '') {
  return useQuery({
    queryKey: almacenKeys.existencias(ruta, ubicacion),
    queryFn: () => api.get<AlmacenExistencia[]>(`${ruta}/existencias${filtro(ubicacion)}`),
    enabled: !!ruta,
    staleTime: CINCO_MINUTOS,
    placeholderData: (anterior) => anterior,
  });
}

export function useAlmacenDevoluciones(ruta: string | null) {
  return useQuery({
    queryKey: almacenKeys.devoluciones(ruta),
    queryFn: () => api.get<AlmacenDevoluciones>(`${ruta}/devoluciones`),
    enabled: !!ruta,
    staleTime: CINCO_MINUTOS,
    placeholderData: (anterior) => anterior,
  });
}
