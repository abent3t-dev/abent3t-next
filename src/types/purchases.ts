// ==========================================
// TIPOS PARA MODULO DE COMPRAS
// ==========================================

// Estados de Requisicion (segun DB enum)
export type RequisitionStatus =
  | 'en_revision'
  | 'en_aprobacion'
  | 'aprobada'
  | 'en_progreso'
  | 'cerrada'
  | 'cancelada';

// Tipo de gasto
export type ExpenseType = 'CAPEX' | 'OPEX';

// Fuente de la requisicion
export type RequisitionSource = 'manual' | 'maximo' | 'sap';

// Estados del workflow de aprobacion
export type ApprovalWorkflowStatus = 'pendiente' | 'aprobado' | 'rechazado';

// Estados de aprobacion individual
export type ApprovalStatus = 'pendiente' | 'aprobada' | 'rechazada' | 'esperando';

// Estados de PO
export type POStatus =
  | 'borrador'
  | 'enviada'
  | 'confirmada'
  | 'en_transito'
  | 'entregada_parcial'
  | 'entregada_completa'
  | 'cancelada';

// Tipos de adquisicion
export type ProcurementType =
  | 'adjudicacion_directa'
  | 'licitacion_publica'
  | 'invitacion_restringida'
  | 'convenio_marco'
  | 'compra_consolidada';

// ==========================================
// INTERFACES
// ==========================================

// Proveedor
export interface Supplier {
  id: string;
  legal_name: string;
  commercial_name: string | null;
  tax_id: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  performance_score: number;
  is_blocked: boolean;
  blocked_reason: string | null;
  is_active: boolean;
  // Origen del registro (espejo de SAP): los basicos de source='sap' son de
  // solo lectura; puntuacion/bloqueo siguen siendo de ABENT.
  source: 'manual' | 'sap';
  external_id: string | null;
  currency: string | null;
  sap_valid: boolean | null;
  sap_frozen: boolean | null;
  created_at: string;
  updated_at: string;
}

// Desempeno del proveedor
export interface SupplierPerformance {
  supplier_id: string;
  supplier_name: string;
  performance_score: number;
  total_orders: number;
  delivered_orders: number;
  on_time_delivery_rate: number;
  total_amount: number;
  is_blocked: boolean;
}

// Tipo de compra
export interface PurchaseType {
  id: string;
  name: string;
  key: string;
  requires_contract: boolean;
  description: string | null;
  is_active: boolean;
}

// Dia festivo
export interface Holiday {
  id: string;
  holiday_date: string;
  description: string;
  is_active: boolean;
}

// Requisicion de compra
export interface Requisition {
  id: string;
  rq_number: string;
  description: string;
  requester_id: string;
  department_id: string | null;
  buyer_id: string | null;
  status: RequisitionStatus;
  expense_type: ExpenseType;
  source: RequisitionSource;
  external_id: string | null;
  estimated_amount: number;
  justification: string | null;
  created_date: string;
  required_date: string | null;
  closed_date: string | null;
  business_days_elapsed: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // Relaciones
  requester?: {
    id: string;
    full_name: string;
    email: string;
  } | null;
  buyer?: {
    id: string;
    full_name: string;
    email: string;
  } | null;
  department?: {
    id: string;
    name: string;
  } | null;
}

// Historial de cambios de requisicion
export interface RequisitionHistory {
  id: string;
  requisition_id: string;
  field_changed: string;
  old_value: string | null;
  new_value: string;
  changed_by: string;
  changed_at: string;
  changed_by_user?: {
    id: string;
    full_name: string;
  } | null;
}

// Workflow de aprobaciones
export interface ApprovalWorkflow {
  id: string;
  requisition_id: string;
  current_level: number;
  status: ApprovalWorkflowStatus;
  started_at: string;
  completed_at: string | null;
  is_active: boolean;
  approvals?: Approval[];
  level_names?: Record<number, string>;
}

// Aprobacion individual
export interface Approval {
  id: string;
  workflow_id: string;
  level: number;
  approver_id: string;
  status: ApprovalStatus;
  approved_at: string | null;
  rejected_at: string | null;
  rejection_reason: string | null;
  time_to_approve: number | null;
  is_active: boolean;
  approver?: {
    id: string;
    full_name: string;
    email: string;
    role: string;
  } | null;
  workflow?: ApprovalWorkflow & {
    requisition?: Requisition;
  };
}

// Orden de compra
export interface PurchaseOrder {
  id: string;
  po_number: string;
  requisition_id: string;
  supplier_id: string;
  contract_id: string | null;
  purchase_type_id: string | null;
  expense_type: ExpenseType;
  amount: number;
  currency: string;
  expected_delivery_date: string;
  actual_delivery_date: string | null;
  status: POStatus;
  notes: string | null;
  buyer_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // Relaciones
  requisition?: {
    id: string;
    rq_number: string;
    description: string;
    expense_type: ExpenseType;
    requester_id: string;
  } | null;
  supplier?: {
    id: string;
    legal_name: string;
    commercial_name: string | null;
    tax_id: string;
    email: string | null;
  } | null;
  buyer?: {
    id: string;
    full_name: string;
  } | null;
  purchase_type?: {
    id: string;
    name: string;
    key: string;
  } | null;
}

// ==========================================
// ESTADISTICAS
// ==========================================

// Estadisticas de requisiciones
export interface RequisitionStats {
  total: number;
  by_status: Record<RequisitionStatus, number>;
  by_type: Record<ExpenseType, number>;
  total_estimated_amount: number;
  average_business_days: number;
}

// Estadisticas de aprobaciones por nivel
export interface ApprovalStats {
  [level: number]: {
    level: number;
    level_name: string;
    total: number;
    approved: number;
    rejected: number;
    pending: number;
    approval_rate: number;
    average_time_days: number;
    approver: {
      id: string;
      full_name: string;
      role: string;
    } | null;
  };
}

// Estadisticas de POs
export interface PurchaseOrderStats {
  total: number;
  total_amount: number;
  by_status: Record<POStatus, { count: number; amount: number }>;
  by_type: Record<ExpenseType, { count: number; amount: number }>;
  by_purchase_type: Record<string, { count: number; amount: number }>;
}

// ==========================================
// FILTROS
// ==========================================

export interface RequisitionFilters {
  status?: RequisitionStatus;
  expense_type?: ExpenseType;
  buyer_id?: string;
  requester_id?: string;
  department_id?: string;
  source?: RequisitionSource;
  date_from?: string;
  date_to?: string;
}

export interface PurchaseOrderFilters {
  status?: POStatus;
  supplier_id?: string;
  purchase_type_id?: string;
  expense_type?: ExpenseType;
  date_from?: string;
  date_to?: string;
}

// ==========================================
// LABELS PARA UI
// ==========================================

export const REQUISITION_STATUS_LABELS: Record<RequisitionStatus, string> = {
  en_revision: 'En Revisión',
  en_aprobacion: 'En Aprobación',
  aprobada: 'Aprobada',
  en_progreso: 'En Progreso',
  cerrada: 'Cerrada',
  cancelada: 'Cancelada',
};

export const REQUISITION_STATUS_COLORS: Record<RequisitionStatus, string> = {
  en_revision: 'blue',
  en_aprobacion: 'yellow',
  aprobada: 'green',
  en_progreso: 'yellow',
  cerrada: 'green',
  cancelada: 'red',
};

export const PO_STATUS_LABELS: Record<POStatus, string> = {
  borrador: 'Borrador',
  enviada: 'Enviada',
  confirmada: 'Confirmada',
  en_transito: 'En Tránsito',
  entregada_parcial: 'Entregada Parcial',
  entregada_completa: 'Entregada Completa',
  cancelada: 'Cancelada',
};

export const PO_STATUS_COLORS: Record<POStatus, string> = {
  borrador: 'gray',
  enviada: 'blue',
  confirmada: 'indigo',
  en_transito: 'yellow',
  entregada_parcial: 'orange',
  entregada_completa: 'green',
  cancelada: 'red',
};

export const PROCUREMENT_TYPE_LABELS: Record<ProcurementType, string> = {
  adjudicacion_directa: 'Adjudicacion Directa',
  licitacion_publica: 'Licitacion Publica',
  invitacion_restringida: 'Invitacion Restringida',
  convenio_marco: 'Convenio Marco',
  compra_consolidada: 'Compra Consolidada',
};

export const EXPENSE_TYPE_LABELS: Record<ExpenseType, string> = {
  CAPEX: 'CAPEX',
  OPEX: 'OPEX',
};

export const APPROVAL_LEVEL_NAMES: Record<number, string> = {
  1: 'Nivel 1 (David)',
  2: 'Nivel 2 (Gilberto)',
  3: 'Nivel 3 (Uriel)',
  4: 'Director General',
};

// ==========================================
// INTEGRACION MAXIMO (Fase INT-5) — lectura de staging
// Fuente: GET /maximo/* (dominio) y GET /integrations/maximo/* (sync Int-3).
// Los campos son snake_case como los entrega la API; null = dato que Maximo
// no trae (historicos, decision 20.A.1: la UI muestra "—", no oculta filas).
// ==========================================

/** O2 (2026-11-17): 'rfqs' = solicitudes de cotización (AB_COTIZACIONES). */
export type MaximoSyncTarget = 'purchase_orders' | 'contracts' | 'rfqs';

/**
 * G1 (2026-09-28): proveedor EFECTIVO de Maximo — el de SAP si la OC migró
 * (`sap_oc`) o por el cruce de su código (`sap_cruce`); si no, el de Maximo.
 * `vendor_id` / `vendor_name` conservan lo que dice el maestro de Maximo.
 */
export type SupplierSource = 'sap_oc' | 'sap_cruce' | 'maximo';
export interface SupplierFields {
  /** Llave de filtro: `sap:P0000219` / `maximo:P0000440`. */
  supplier_key: string | null;
  supplier_code: string | null;
  supplier_name: string | null;
  supplier_source: SupplierSource | null;
  /** "en Maximo: NOMBRE (CÓDIGO)" cuando Maximo lo nombra distinto. */
  supplier_note: string | null;
}
export const SUPPLIER_SOURCE_LABELS: Record<SupplierSource, string> = {
  sap_oc: 'Según SAP: la OC ya migró a SAP a nombre de este proveedor',
  sap_cruce: 'Según SAP: las OC migradas de este código de Maximo quedaron a nombre de este proveedor',
  maximo: 'Según el maestro de proveedores de Maximo',
};

export interface MaximoPurchaseOrder extends SupplierFields {
  id: string;
  ponum: string;
  siteid: string | null;
  revisionnum: number | null;
  status: string | null;
  description: string | null;
  vendor_id: string | null;
  vendor_name: string | null;
  /** TOTALCOST de Maximo, con IVA. */
  total_cost: number | null;
  currency: string | null;
  /**
   * K6/K7 (2026-10-05): sin IVA = Σ POLINE.LINECOST, solo si todas las
   * líneas lo traen; null = "No disponible" (no se estima con TOTALCOST).
   */
  subtotal: number | null;
  /** K1/K7: recepción en Maximo (RECEIPTS); null = "No disponible" (`maximoReceiptBadge`). */
  receipt_status: string | null;
  /** K2/K7: integración con SAP (PO5, literal); null = "Sin dato" (`maximoIntegrationBadge`). */
  integration_status: string | null;
  /**
   * K7: OC de SAP que copió esta PO (la menor `doc_num` con su
   * `maximo_ponum`, misma regla que Expeditación); null = no está en SAP.
   */
  oc_sap: number | null;
  ab_ahorro: number | null;
  ab_tipocomp: string | null;
  ab_clasfpo: string | null;
  requested_by: string | null;
  /** D6 (2026-09-23): nombre según los alias de Maximo; null = sin alias (se muestra el código). */
  requested_by_name: string | null;
  /** E4 (2026-09-25): comprador (PURCHASEAGENT) y nombre a mostrar (alias > Maximo > usuario). */
  purchase_agent: string | null;
  purchase_agent_name: string | null;
  /** F1: quién creó la OC (CHANGEBY del primer estatus); respaldo "Capturó". */
  created_by: string | null;
  buyer_name: string | null;
  buyer_kind: BuyerKind;
  department: string | null;
  approved_at: string | null;
  /** Usuario Maximo que aprobó (sprint 2026-09-22, B3); null si no aplica. */
  approved_by: string | null;
  approved_by_name: string | null;
  /** Primer WAPPR; approved_at − waiting_approval_at = días de aprobación. */
  waiting_approval_at: string | null;
  created_at_source: string | null;
  last_changed_at: string | null;
  last_seen_at: string;
  raw?: unknown; // solo llega en el detalle para PURCHASE_ADMINS
}

export interface MaximoRevision {
  id: string;
  revisionnum: number | null;
  siteid: string | null;
  status: string | null;
  rowstamp: string | null;
  last_changed_at: string | null;
  last_seen_at: string;
}

/**
 * K7 (2026-10-05): línea de la PO (POLINE del raw canonizado). Sin cantidad
 * pedida: ORDERQTY no llega en AB_COMPRAS.
 */
export interface MaximoPurchaseOrderLine {
  line_num: number | null;
  item_num: string | null;
  description: string | null;
  /** RECEIVEDQTY. */
  received_qty: number | null;
  /** LINECOST: importe sin IVA, en la moneda de la OC. */
  line_cost: number | null;
  /** RECEIPTSCOMPLETE: la línea ya se recibió completa. */
  receipts_complete: boolean | null;
}

export interface MaximoPurchaseOrderDetail {
  current: MaximoPurchaseOrder;
  revisions: MaximoRevision[];
  /** K7: vacío si la OC no trae líneas. */
  lines: MaximoPurchaseOrderLine[];
}

/**
 * E2 (2026-09-25): contrato de Maximo agrupado — una fila por contrato
 * (última revisión) con las PR que lo usan (`group=contract`).
 */
export interface MaximoContractGroup extends SupplierFields {
  contractnum: string;
  /** Clave para abrir el detalle (PR de la fila representativa). */
  detail_key: string;
  revisionnum: number | null;
  status: string | null;
  vendor_id: string | null;
  vendor_name: string | null;
  currency: string | null;
  contract_value: number | null;
  consumed_value: number | null;
  balance_value: number | null;
  maxvol: number | null;
  start_date: string | null;
  end_date: string | null;
  department: string | null;
  pr_count: number;
  prs: Array<{
    prnum: string | null;
    status: string | null;
    /** K4.4 (2026-10-05): estatus y fechas DE LA PR (ver `MaximoContract`). */
    pr_status: string | null;
    pr_issue_date: string | null;
    pr_approved_at: string | null;
    requested_by: string | null;
    requested_by_name: string | null;
    created_at_source: string | null;
    approved_at: string | null;
  }>;
}

export interface MaximoContract extends SupplierFields {
  id: string;
  prnum: string | null;
  contractnum: string | null;
  revisionnum: number | null;
  /** Estatus del contrato; sin contrato, el de la PR (el de la PR va en `pr_status`). */
  status: string | null;
  maxvol: number | null;
  total_cost: number | null;
  currency: string | null;
  start_date: string | null;
  end_date: string | null;
  vendor_id: string | null;
  vendor_name: string | null;
  requested_by: string | null;
  requested_by_name: string | null;
  department: string | null;
  approved_at: string | null;
  approved_by: string | null;
  approved_by_name: string | null;
  created_at_source: string | null;
  /**
   * K3/K4 (2026-10-05): estatus DE LA PR (raíz de AB_CONTRATOS: WAPPR, APPR,
   * CLOSE, CAN; etiquetas en `maximoPrStatusBadge`), aparte de `status`.
   * null = sin dato (antes del primer full con el mapper de K3).
   */
  pr_status: string | null;
  /** K3: ISSUEDATE de la PR (su creación). */
  pr_issue_date: string | null;
  /** K3: STATUSDATE de la PR (desde cuándo está en su estatus). */
  pr_status_date: string | null;
  /** K3: primer APPR de la PR = llegada a Compras; null = sin APPR. */
  pr_approved_at: string | null;
  contract_ref_num: string | null;
  contract_value: number | null;
  /**
   * D7: monto de la PR en Maximo (PR.TOTALCOST, base desconocida: no se
   * combina con las solicitudes de SAP); null = sin dato ("No disponible").
   */
  pr_total: number | null;
  /** D8: consumido del contrato; null = no expuesto por la OS. */
  consumed_value: number | null;
  /** D8: valor − consumido; null si falta alguno (nunca 0). */
  balance_value: number | null;
  purchview_count: number;
  has_contract: boolean;
  /** I8 (2026-09-30): alguna OC vigente de Maximo usa esta PR. */
  has_po?: boolean;
  /**
   * Pedido de Ingrid (2026-12-16), en Solicitudes: las RQ de la PR por sus
   * OC; vacío = sin RQ ligada (ausente con el api anterior).
   */
  rq_nums?: string[];
  last_changed_at: string | null;
  last_seen_at: string;
  raw?: unknown;
}

export interface MaximoContractRevision {
  id: string;
  contractnum: string | null;
  revisionnum: number | null;
  status: string | null;
  pr_rowstamp: string | null;
  contract_rowstamp: string | null;
  last_changed_at: string | null;
  last_seen_at: string;
}

export interface MaximoContractLine {
  lineNum: number | null;
  itemNum: string | null;
  description: string | null;
  quantity: number | null;
  unitCost: number | null;
}

export interface MaximoContractStatusEntry {
  status: string | null;
  changedAt: string | null;
}

/**
 * K3 (2026-10-05): cambio de estatus de la PR (PRSTATUS), una vez por PR,
 * ordenado por fecha y PRSTATUSID.
 */
export interface MaximoPrStatusEntry {
  status: string;
  changedAt: string | null;
  /** Usuario de Maximo (CHANGEBY). */
  changedBy: string | null;
  /** D6: nombre según los alias de Maximo; null = sin alias (se muestra el código). */
  changedByName: string | null;
  /** MEMO (p. ej. el motivo de la cancelación). */
  memo: string | null;
}

export interface MaximoContractDetail {
  current: MaximoContract;
  revisions: MaximoContractRevision[];
  lines: MaximoContractLine[];
  /** Historial del CONTRATO (CONTRACTSTATUS); vacío sin contrato. */
  statusHistory: MaximoContractStatusEntry[];
  /** K3: historial de la PR; vacío sin prnum (contrato directo). */
  prStatusHistory: MaximoPrStatusEntry[];
}

export interface MaximoStatusCount {
  status: string | null;
  count: number;
}

export interface MaximoSyncRun {
  id: string;
  target: MaximoSyncTarget;
  triggered_by: 'cron' | 'manual' | 'seed';
  triggered_by_user_id: string | null;
  started_at: string;
  finished_at: string | null;
  status: 'running' | 'success' | 'partial' | 'failed';
  pages_total: number | null;
  pages_ok: number;
  records_fetched: number;
  records_inserted: number;
  records_updated: number;
  /** K8: mismo rowstamp, re-mapeadas por mapper o hash nuevos (no es cambio real). */
  records_remapped: number;
  records_unchanged: number;
  records_failed: number;
  filter_warnings: unknown;
  error_summary: string | null;
  mapper_version: string;
}

export interface MaximoSyncStatus {
  enabled: boolean;
  contractsEnabled: boolean;
  /** O2: MAXIMO_RFQS_ENABLED; ausente con un api anterior a O2. */
  rfqsEnabled?: boolean;
  intervalMinutes: number;
  pageSize: number;
  running: MaximoSyncTarget[];
  /** O2: `rfqs` falta con un api anterior a O2. */
  lastRuns: Partial<Record<MaximoSyncTarget, MaximoSyncRun | null>>;
  counts: Partial<Record<MaximoSyncTarget, number>>;
}

export interface MaximoSummaryLastRun {
  status: string;
  triggered_by: string;
  started_at: string;
  finished_at: string | null;
  records_inserted: number;
  records_updated: number;
  /** K8: re-mapeos sin cambio real. */
  records_remapped: number;
  records_unchanged: number;
  records_failed: number;
}

export interface MaximoSummary {
  syncEnabled: boolean;
  /** D4: año aplicado (null = todo). */
  year: number | null;
  purchaseOrders: { total: number; byStatus: MaximoStatusCount[] };
  /** Filas de AB_CONTRATOS por `status` (el del contrato; sin contrato, el de la PR). */
  contracts: {
    /** Filas PR–contrato (con y sin contrato). */
    total: number;
    /** Filas PR–contrato CON contrato: un contrato cuenta una vez por PR. */
    withContract: number;
    /**
     * H5 (2026-10-05): contratos distintos (por `contractnum`, la llave de la
     * pestaña Contratos agrupada), con el mismo año. Es el renglón
     * "Contratos" del tablero.
     */
    distinct: number;
    byStatus: MaximoStatusCount[];
  };
  /**
   * K4.4 (2026-10-05): solicitudes (PR) por el estatus DE LA PR, una por PR;
   * con año, por su creación (`pr_issue_date`). null en `status` = sin dato.
   * H8: `total` null (y `byStatus` vacío) con año cuando ninguna PR trae
   * estatus todavía (antes del primer full): "No disponible", no 0.
   */
  requests: { total: number | null; byStatus: MaximoStatusCount[] };
  lastSync: Record<MaximoSyncTarget, MaximoSummaryLastRun | null>;
}

/**
 * L3 (tabla del cliente, 2026-10-07): titular de cada nivel de autorización
 * de Maximo (APPRn / APPRnREV = "Autorización n"). Es el TITULAR del nivel,
 * no necesariamente quien aprobó: quién aprobó sale del usuario del
 * historial y su nombre, del alias. No es el flujo interno de requisiciones
 * (`APPROVAL_LEVEL_NAMES`). Misma tabla en el API (`maximo-status.util.ts`).
 */
export const MAXIMO_APPROVAL_LEVELS: Readonly<Record<number, string>> = {
  1: 'David Alejandro Rodríguez Ojeda',
  2: 'Miguel Ángel Ortiz García',
  3: 'Gilberto Maltos Vázquez',
  4: 'Uriel Lases García',
  5: 'Alejandro Escandón',
};

/** Niveles de la tabla del cliente, en orden (hoy, del 1 al 5). */
export const MAXIMO_APPROVAL_LEVEL_NUMBERS = Object.keys(MAXIMO_APPROVAL_LEVELS).map(Number);

/** Último nivel de la tabla del cliente (hoy, 5); después sigue APPR. */
export const MAXIMO_LAST_APPROVAL_LEVEL = Math.max(...MAXIMO_APPROVAL_LEVEL_NUMBERS);

/** Titular del nivel n; null si el nivel no está en la tabla del cliente. */
export function maximoLevelHolder(level: number | null): string | null {
  return level === null ? null : (MAXIMO_APPROVAL_LEVELS[level] ?? null);
}

const MAXIMO_IN_APPROVAL_BADGE_CLASS = 'bg-yellow-100 text-yellow-800';

// Estatus de Maximo: vocabulario libre de la fuente — se muestran tal cual,
// solo se colorean los conocidos (clases completas, patron de platforms.ts).
// Las llaves también son las opciones del filtro de estatus.
export const MAXIMO_STATUS_BADGE_CLASSES: Record<string, string> = {
  APPR: 'bg-green-100 text-green-800',
  CLOSE: 'bg-gray-200 text-gray-700',
  COMP: 'bg-green-100 text-green-800',
  WAPPR: MAXIMO_IN_APPROVAL_BADGE_CLASS,
  // G7/L3: autorización por nivel (estatus propios de A3T): APPR1–APPR5 y
  // APPR1REV–APPR5REV, uno por nivel de MAXIMO_APPROVAL_LEVELS
  ...Object.fromEntries(MAXIMO_APPROVAL_LEVEL_NUMBERS.map((n) => [`APPR${n}`, MAXIMO_IN_APPROVAL_BADGE_CLASS])),
  ...Object.fromEntries(MAXIMO_APPROVAL_LEVEL_NUMBERS.map((n) => [`APPR${n}REV`, MAXIMO_IN_APPROVAL_BADGE_CLASS])),
  PNDREV: 'bg-yellow-100 text-yellow-800',
  REVISD: 'bg-blue-100 text-blue-800',
  INPRG: 'bg-blue-100 text-blue-800',
  // L3: "En suspenso"
  HOLD: 'bg-orange-100 text-orange-800',
  CAN: 'bg-red-100 text-red-800',
  CANCEL: 'bg-red-100 text-red-800',
};

/**
 * Etiquetas en español de los estatus conocidos de Maximo (A2), con las
 * palabras del cliente (L3, tabla del 2026-10-07; en la OC, en femenino:
 * Cancelada, Cerrada, Revisada). APPRn / APPRnREV ("Autorización n") se
 * resuelven en `maximoStatusLabel`. Misma tabla en el API.
 */
export const MAXIMO_STATUS_LABELS: Record<string, string> = {
  APPR: 'Aprobada',
  WAPPR: 'En espera de aprobación',
  PNDREV: 'Revisión pendiente',
  REVISD: 'Revisada',
  INPRG: 'En progreso',
  HOLD: 'En suspenso',
  COMP: 'Completada',
  CLOSE: 'Cerrada',
  CAN: 'Cancelada',
  CANCEL: 'Cancelada',
  DRAFT: 'Borrador',
};

/**
 * D2 (2026-09-23): etiqueta de `maximoStatusLabel` cuando la OC o el
 * contrato no traen estatus. K7 (2026-10-05): la PR ya trae el suyo
 * (`pr_status`, K3) y se rotula con `maximoPrStatusLabel`, no con esta.
 */
export const MAXIMO_NO_STATUS_LABEL = 'Sin estatus en Maximo';

// ── K7 (2026-10-05): estatus DE LA PR (`pr_status`, raíz de AB_CONTRATOS),
// con etiquetas propias: para Compras, APPR es la llegada de la solicitud.
// Las OC y los contratos siguen con `maximoStatusLabel`.

export type MaximoPrStatus = 'WAPPR' | 'APPR' | 'CLOSE' | 'CAN';

/** K7: opciones del filtro `pr_status` (multiselect y chips), con su badge. */
export const MAXIMO_PR_STATUS_OPTIONS: Array<{ value: MaximoPrStatus; label: string; className: string }> = [
  { value: 'WAPPR', label: 'En aprobación', className: 'bg-yellow-100 text-yellow-800' },
  { value: 'APPR', label: 'Aprobada: llegó a Compras', className: 'bg-green-100 text-green-800' },
  { value: 'CLOSE', label: 'Cerrada', className: 'bg-gray-200 text-gray-700' },
  { value: 'CAN', label: 'Cancelada', className: 'bg-red-100 text-red-800' },
];

/** La PR no trae estatus (null: antes del primer full con el mapper de K3). */
export const MAXIMO_PR_STATUS_NOT_AVAILABLE = 'No disponible';

function maximoPrStatusOption(status: string) {
  const key = status.toUpperCase();
  return MAXIMO_PR_STATUS_OPTIONS.find((o) => o.value === key);
}

/** Estatus de la PR; null = "No disponible"; un valor desconocido sale tal cual. */
export function maximoPrStatusLabel(status: string | null | undefined): string {
  if (!status) return MAXIMO_PR_STATUS_NOT_AVAILABLE;
  return maximoPrStatusOption(status)?.label ?? status;
}

/** Estatus de la PR como badge; el title lleva el código. */
export function maximoPrStatusBadge(status: string | null | undefined): MaximoBadge {
  if (!status) {
    return {
      label: MAXIMO_PR_STATUS_NOT_AVAILABLE,
      className: 'bg-gray-50 text-gray-400',
      title: 'Maximo no trae el estatus (STATUS) de esta PR',
    };
  }
  const option = maximoPrStatusOption(status);
  return {
    label: option?.label ?? status,
    className: option?.className ?? 'bg-gray-100 text-gray-700',
    title: `Estatus de la PR en Maximo (STATUS): ${status}`,
  };
}

const MAXIMO_LEVEL_STATUS = /^APPR(\d+)$/;
const MAXIMO_LEVEL_REVISION_STATUS = /^APPR(\d+)REV$/;

/** G7: nivel ya aprobado de APPRn / APPRnREV; null para cualquier otro. */
export function maximoApprovedLevel(status: string | null): number | null {
  if (!status) return null;
  const match = MAXIMO_LEVEL_STATUS.exec(status) ?? MAXIMO_LEVEL_REVISION_STATUS.exec(status);
  return match ? Number(match[1]) : null;
}

/** G7: WAPPR, APPRn y APPRnREV (cualquier n) = la OC sigue en aprobación. */
export function isMaximoInApproval(status: string | null): boolean {
  return status === 'WAPPR' || maximoApprovedLevel(status) !== null;
}

/** L3: APPRn y APPRnREV = "Autorización n" (tabla del cliente). */
export function maximoStatusLabel(status: string | null): string {
  if (!status) return MAXIMO_NO_STATUS_LABEL;
  const known = MAXIMO_STATUS_LABELS[status];
  if (known) return known;
  const level = maximoApprovedLevel(status);
  return level === null ? status : `Autorización ${level}`;
}

/**
 * L3: etiqueta para chips y barras, donde los estatus salen lado a lado sin
 * tooltip: APPRn y APPRnREV se llaman igual ("Autorización n"), así que los
 * de nivel llevan el código ("Autorización 2 (APPR2REV)").
 */
export function maximoStatusListLabel(status: string | null): string {
  const label = maximoStatusLabel(status);
  return maximoApprovedLevel(status) === null ? label : `${label} (${status})`;
}

/**
 * G7: tooltip de un estatus — siempre con el código. L3: APPRn / APPRnREV
 * con el titular del nivel ("APPR2 · Autorización 2 · Miguel Ángel Ortiz
 * García"); INPRG, con quién la pone.
 */
export function maximoStatusTitle(status: string | null): string | undefined {
  if (!status) return undefined;
  const label = maximoStatusLabel(status);
  if (label === status) return status;
  const titular = maximoLevelHolder(maximoApprovedLevel(status));
  if (titular) return `${status} · ${label} · ${titular}`;
  if (status === 'INPRG') return `${status} · ${label} · la ponen los compradores después de la aprobación`;
  return `${status} · ${label}`;
}

/** Clave sintética del grupo "En aprobación" en los pies (G7). */
export const MAXIMO_IN_APPROVAL_KEY = 'EN_APROBACION';

/**
 * G7: junta WAPPR, APPRn y APPRnREV en un solo segmento "En aprobación"
 * (con sus códigos, para navegar a la tabla con todos ellos).
 */
export function groupMaximoStatusCounts<T extends { status: string | null; count: number }>(
  rows: T[],
): Array<{ status: string | null; count: number; codes: string[] }> {
  const out: Array<{ status: string | null; count: number; codes: string[] }> = [];
  let inApproval: { status: string; count: number; codes: string[] } | null = null;
  for (const row of rows) {
    if (row.status && isMaximoInApproval(row.status)) {
      if (!inApproval) {
        inApproval = { status: MAXIMO_IN_APPROVAL_KEY, count: 0, codes: [] };
        out.push(inApproval);
      }
      inApproval.count += row.count;
      inApproval.codes.push(row.status);
      continue;
    }
    out.push({ status: row.status, count: row.count, codes: row.status ? [row.status] : [] });
  }
  return out;
}

/** Etiqueta de los pies: el grupo sintético se llama "En aprobación". */
export function maximoGroupLabel(status: string | null): string {
  return status === MAXIMO_IN_APPROVAL_KEY ? 'En aprobación' : maximoStatusLabel(status);
}

/** Colores de gráfica por estatus (mismo criterio que los badges). */
export const MAXIMO_STATUS_CHART_COLORS: Record<string, string> = {
  APPR: '#52AF32',
  COMP: '#2f7d1c',
  WAPPR: '#f59e0b',
  EN_APROBACION: '#f59e0b',
  PNDREV: '#DFA922',
  REVISD: '#3b82f6',
  INPRG: '#222D59',
  // L3: "En suspenso"
  HOLD: '#ea580c',
  CLOSE: '#9ca3af',
  CAN: '#ef4444',
  CANCEL: '#ef4444',
  DRAFT: '#a78bfa',
};

export const SAP_STATUS_CHART_COLORS: Record<string, string> = {
  open: '#52AF32',
  bost_Open: '#52AF32',
  close: '#9ca3af',
  bost_Close: '#9ca3af',
  cancelled: '#ef4444',
};

/** Estatus nulo o desconocido: gris pizarra, distinto de "Cerrada". */
export const UNKNOWN_STATUS_CHART_COLOR = '#475569';

const EXTRA_CHART_COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#84cc16'];

/**
 * Un color por estatus: el fijo si se conoce, gris pizarra si es nulo y, para
 * estatus nuevos, uno de reserva que no repita un color ya usado en la gráfica.
 */
export function statusChartColors(
  statuses: Array<string | null>,
  known: Record<string, string>,
): string[] {
  const used = new Set<string>();
  const fixed = statuses.map((s) => {
    const color = s === null ? UNKNOWN_STATUS_CHART_COLOR : known[s];
    if (color) used.add(color);
    return color;
  });
  const spare = EXTRA_CHART_COLORS.filter((c) => !used.has(c));
  let next = 0;
  return fixed.map((c) => c ?? spare[next++ % spare.length] ?? UNKNOWN_STATUS_CHART_COLOR);
}

export function maximoStatusBadgeClass(status: string | null): string {
  return (
    (status && MAXIMO_STATUS_BADGE_CLASSES[status]) ||
    // L3: un nivel fuera de la tabla (APPR6…) también va como en aprobación
    (isMaximoInApproval(status) ? MAXIMO_IN_APPROVAL_BADGE_CLASS : 'bg-gray-100 text-gray-800')
  );
}

export const MAXIMO_RUN_STATUS_LABELS: Record<MaximoSyncRun['status'], string> = {
  running: 'En curso',
  success: 'Exitosa',
  partial: 'Parcial',
  failed: 'Fallida',
};

export const MAXIMO_RUN_STATUS_CLASSES: Record<MaximoSyncRun['status'], string> = {
  running: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  partial: 'bg-amber-100 text-amber-800',
  failed: 'bg-red-100 text-red-800',
};

export const MAXIMO_TARGET_LABELS: Record<MaximoSyncTarget, string> = {
  purchase_orders: 'Órdenes (PO)',
  contracts: 'Contratos',
  rfqs: 'Solicitudes de cotización (RQ)',
};

export const MAXIMO_TRIGGER_LABELS: Record<MaximoSyncRun['triggered_by'], string> = {
  cron: 'Automático',
  manual: 'Manual',
  seed: 'Carga inicial (dev)',
};

// ==========================================
// GESTION DE CONTRATOS (§15) — repositorio documental
// NO confundir con MaximoContract (staging de solo lectura): son dos mundos
// separados sin vinculo (regla 1 de la fase §15).
// ==========================================

export type ContractDocumentType =
  | 'contrato'
  | 'addenda'
  | 'convenio'
  | 'carta_compromiso'
  | 'otro';

export type ContractStatus = 'vigente' | 'vencido' | 'renovado' | 'cancelado';

/**
 * I6 (go-live 2026-09-30) — control de contratos de Compras: la carpeta
 * (A3T-0003) agrupa el contrato con su carta de intención, enmiendas y
 * convenios; el número = carpeta + sufijo del tipo (mismo criterio que el
 * backend, contract-catalog.ts).
 */
export type ContractDocKind =
  | 'contrato'
  | 'carta_intencion'
  | 'enmienda'
  | 'convenio_modificatorio'
  | 'terminacion'
  | 'acta_recepcion'
  | 'cesion_derechos'
  | 'otro';

export const CONTRACT_DOC_KIND_LABELS: Record<ContractDocKind, string> = {
  contrato: 'Contrato',
  carta_intencion: 'Carta de intención',
  enmienda: 'Enmienda',
  convenio_modificatorio: 'Convenio modificatorio',
  terminacion: 'Terminación',
  acta_recepcion: 'Acta de recepción',
  cesion_derechos: 'Cesión de derechos',
  otro: 'Otro',
};

const CONTRACT_DOC_KIND_SUFFIX: Record<ContractDocKind, string> = {
  contrato: '',
  carta_intencion: 'CI',
  enmienda: 'E',
  convenio_modificatorio: 'CM',
  terminacion: 'TER',
  acta_recepcion: 'AR',
  cesion_derechos: 'CD',
  otro: 'OT',
};

/** Las 11 áreas usuarias del catálogo de Compras (el responsable es el área). */
export const CONTRACT_USER_AREAS = [
  'Operaciones',
  'Legal',
  'Dirección',
  'Recursos Humanos',
  'Comercial',
  'Medición',
  'Finanzas',
  'Servicios Generales',
  'IT',
  'Seguridad patrimonial',
  'GEV',
] as const;

/** "a3t-3" → "A3T-0003"; null si no tiene la forma A3T-0000. */
export function normalizeCarpeta(value: string): string | null {
  const match = /^A3T\s*-?\s*(\d{1,4})$/i.exec(value.trim());
  return match ? `A3T-${match[1].padStart(4, '0')}` : null;
}

/**
 * Número que tendrá el documento (vista previa del alta): A3T-0003,
 * A3T-0003-CI, A3T-0003-E2… Si ya existe, el backend le agrega -2.
 */
export function previewContractNumber(carpeta: string, kind: ContractDocKind, n: number | null): string | null {
  const folder = normalizeCarpeta(carpeta);
  if (!folder) return null;
  if (kind === 'contrato') return folder;
  return `${folder}-${CONTRACT_DOC_KIND_SUFFIX[kind]}${kind === 'enmienda' && n !== null ? n : ''}`;
}

export interface ContractDocument {
  id: string;
  contract_id: string;
  file_name: string;
  mime_type: string | null;
  file_size_bytes: number | null;
  version: number;
  is_current: boolean;
  uploaded_by: string | null;
  uploaded_at: string;
  // storage_key NUNCA viaja al cliente (la descarga es por signed URL)
}

export interface Contract {
  id: string;
  contract_number: string;
  tomo: string | null;
  document_type: ContractDocumentType;
  service_description: string;
  supplier_id: string;
  /** I6: null = sin fecha (permanentes, "por servicio"; sin alertas). */
  start_date: string | null;
  end_date: string | null;
  /** I6: carpeta (A3T-0003), tipo literal ("Enmienda 3") y área usuaria. */
  carpeta: string | null;
  document_label: string | null;
  user_area: string | null;
  /** I6: tipo del documento dentro de la carpeta (calculado en backend). */
  doc_kind: ContractDocKind;
  total_amount: number | null;
  /** Consumido capturado por Compras (B4); null = "No disponible". */
  consumed_amount: number | null;
  /** total − consumido, calculado en backend; null si falta cualquiera. */
  balance_amount: number | null;
  /** Expediente en SharePoint (lo cargan ellos). */
  external_link: string | null;
  currency: string | null;
  buyer_profile_id: string | null;
  responsible_user_email: string | null;
  responsible_user_name: string | null;
  status: ContractStatus;
  /**
   * J2 (2026-10-01): vencido antes de la carga de la base real (o dado de
   * alta ya vencido): sin avisos de vencimiento. Compras lo desmarca si está
   * en renovación.
   */
  vencido_historico: boolean;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  supplier?: { id: string; legal_name: string; tax_id: string } | null;
  buyer?: { id: string; full_name: string; email: string } | null;
  documents?: ContractDocument[];
}

/** I6: una carpeta con sus documentos (`group=carpeta`). */
export interface ContractGroup {
  key: string;
  carpeta: string | null;
  head: Contract;
  documents: Contract[];
}

export interface ContractFilters {
  status?: ContractStatus;
  supplier_id?: string;
  vence_en_dias?: number;
  search?: string;
}

export const CONTRACT_STATUS_LABELS: Record<ContractStatus, string> = {
  vigente: 'Vigente',
  vencido: 'Vencido',
  renovado: 'Renovado',
  cancelado: 'Cancelado',
};

export const CONTRACT_STATUS_CLASSES: Record<ContractStatus, string> = {
  vigente: 'bg-green-100 text-green-800',
  vencido: 'bg-red-100 text-red-800',
  renovado: 'bg-blue-100 text-blue-800',
  cancelado: 'bg-gray-200 text-gray-700',
};

export const CONTRACT_DOCUMENT_TYPE_LABELS: Record<ContractDocumentType, string> = {
  contrato: 'Contrato',
  addenda: 'Addenda',
  convenio: 'Convenio',
  carta_compromiso: 'Carta compromiso',
  otro: 'Otro',
};

// ==========================================
// COMITE DE COMPRAS (§16) — workflow secuencial data-driven
// La cadena vive en committee_approval_levels (backend); el mapeo esta
// PENDIENTE de confirmar con Ingrid (§20.A.5): la UI muestra un aviso a
// PURCHASE_ADMINS mientras exista algun nivel confirmed=false.
// ==========================================

export type CommitteeStatus =
  | 'borrador'
  | 'en_aprobacion'
  | 'aprobado'
  | 'rechazado'
  | 'cancelado';

export interface PurchaseCommittee {
  id: string;
  committee_number: string;
  committee_date: string;
  title: string;
  description: string | null;
  status: CommitteeStatus;
  current_version: number;
  current_approver_level: number | null;
  submitted_at: string | null;
  approved_at: string | null;
  total_elapsed_hours: number | null;
  created_by: string;
  created_at: string | null;
  updated_at: string | null;
  is_active: boolean;
  author: { id: string; full_name: string | null; email: string } | null;
  current_level: { orden: number; role: string } | null;
  is_my_turn: boolean;
}

export interface CommitteeVersion {
  id: string;
  committee_id: string;
  version: number;
  file_name: string | null;
  external_link: string | null;
  mime_type: string | null;
  file_size_bytes: number | null;
  uploaded_by: string | null;
  uploaded_at: string | null;
}

export interface CommitteeApproval {
  id: string;
  version: number;
  approver_level: number;
  approver: { id: string; full_name: string | null } | null;
  approver_role: string;
  action: 'aprobado' | 'rechazado';
  justification: string | null;
  action_at: string | null;
  elapsed_hours_since_assigned: number | null;
}

export interface CommitteeLevelInfo {
  orden: number;
  role: string;
  has_specific_user: boolean;
  confirmed: boolean;
  /**
   * M3 (2026-10-14): la persona que firma el nivel (null = cualquiera con el
   * rol). Opcional: un api anterior no lo trae.
   */
  profile?: { id: string; full_name: string | null; email: string } | null;
}

export interface CommitteeDetail extends PurchaseCommittee {
  versions: CommitteeVersion[];
  approvals: CommitteeApproval[];
  levels: CommitteeLevelInfo[];
}

export interface CommitteeApprovalLevel {
  id: string;
  orden: number;
  role: string;
  profile_id: string | null;
  /** H3: la persona que firma el nivel (null = cualquiera con el rol). */
  profile: { id: string; full_name: string | null; email: string } | null;
  confirmed: boolean;
  is_active: boolean;
  notes: string | null;
}

export const COMMITTEE_STATUS_LABELS: Record<CommitteeStatus, string> = {
  borrador: 'Borrador',
  en_aprobacion: 'En aprobación',
  aprobado: 'Aprobado',
  rechazado: 'Rechazado',
  cancelado: 'Cancelado',
};

export const COMMITTEE_STATUS_CLASSES: Record<CommitteeStatus, string> = {
  borrador: 'bg-gray-200 text-gray-700',
  en_aprobacion: 'bg-blue-100 text-blue-800',
  aprobado: 'bg-green-100 text-green-800',
  rechazado: 'bg-red-100 text-red-800',
  cancelado: 'bg-gray-100 text-gray-500',
};

// ==========================================
// EXPEDITACION — seguimiento de entregas de POs PROPIAS
// (las POs de Maximo son de solo lectura y no se expeditan desde ABENT).
// El estatus es DERIVADO de fechas + capturas; umbrales T9: riesgo <= 15
// dias naturales, critica desde 7 dias de vencida.
// ==========================================

export type DeliveryStatus =
  | 'sin_fecha'
  | 'en_tiempo'
  | 'en_riesgo'
  | 'retrasada'
  | 'parcial'
  | 'entregada'
  | 'cancelada';

export type ExpeditingSource = 'abent' | 'sap' | 'maximo';

/**
 * I1 (2026-09-30): por qué una OC del ERP ya no es entrega pendiente
 * aunque su sistema la tenga abierta.
 */
export type ErpClosedBy =
  | 'cerrada_maximo'
  | 'cancelada_maximo'
  | 'cerrada_sap'
  | 'cancelada_sap'
  | 'recepcion_completa';

export const ERP_CLOSED_BY_LABELS: Record<ErpClosedBy, string> = {
  cerrada_maximo: 'Cerrada en Maximo',
  cancelada_maximo: 'Cancelada en Maximo',
  cerrada_sap: 'Cerrada en SAP',
  cancelada_sap: 'Cancelada en SAP',
  recepcion_completa: 'Recepción completa en Maximo',
};

/**
 * "INPRG en Maximo" (tooltip del estatus). K1: la recepción ya no va aquí;
 * tiene su columna.
 */
export function maximoStatusText(item: { maximo_status: string | null }): string | null {
  return item.maximo_status ? `${item.maximo_status} en Maximo` : null;
}

// ── K1/K2 (2026-10-05): recepción (RECEIPTS) e integración con SAP (PO5) de
// las OC de Maximo. Las mismas etiquetas en Expeditación, Órdenes → Maximo y
// el detalle de la PO (K7); la API las replica en `expediting.status.ts`.

/** Badge listo para pintar: texto, clases y title (hint). */
export interface MaximoBadge {
  label: string;
  className: string;
  title: string;
}

/** K1: recepción de la OC en Maximo (RECEIPTS). */
export const MAXIMO_RECEIPT_LABELS: Record<string, string> = {
  COMPLETE: 'Completa',
  PARTIAL: 'Parcial',
  NONE: 'Sin recibir',
};

export const MAXIMO_RECEIPT_CLASSES: Record<string, string> = {
  COMPLETE: 'bg-green-100 text-green-800',
  PARTIAL: 'bg-orange-100 text-orange-800',
  NONE: 'bg-gray-100 text-gray-600',
};

/** La OC no trae RECEIPTS (null). */
export const MAXIMO_RECEIPT_NOT_AVAILABLE = 'No disponible';

/** Recepción como badge; null = "No disponible"; un valor desconocido sale tal cual. */
export function maximoReceiptBadge(status: string | null | undefined): MaximoBadge {
  if (!status) {
    return {
      label: MAXIMO_RECEIPT_NOT_AVAILABLE,
      className: 'bg-gray-50 text-gray-400',
      title: 'Maximo no trae la recepción (RECEIPTS) de esta OC',
    };
  }
  const key = status.toUpperCase();
  return {
    label: MAXIMO_RECEIPT_LABELS[key] ?? status,
    className: MAXIMO_RECEIPT_CLASSES[key] ?? 'bg-gray-100 text-gray-700',
    title: `Recepción en Maximo (RECEIPTS): ${status}`,
  };
}

/** K2: estado de integración con SAP (PO.PO5 de Maximo, guardado literal). */
export const MAXIMO_INTEGRATION_LABELS: Record<string, string> = {
  PROCESADO: 'Procesado',
  ERROR: 'Error',
  ACTUALIZAR: 'Actualizar',
  AGREGAR: 'Agregar',
};

/** Hint del title (Jorge, 30-sep: error u otro estado = se migra a mano). */
export const MAXIMO_INTEGRATION_HINTS: Record<string, string> = {
  PROCESADO: 'migró sola a SAP',
  ERROR: 'se captura a mano en SAP',
  ACTUALIZAR: 'significado preguntado a CIISA',
  AGREGAR: 'significado preguntado a CIISA',
};

export const MAXIMO_INTEGRATION_CLASSES: Record<string, string> = {
  PROCESADO: 'bg-green-100 text-green-800',
  ERROR: 'bg-red-100 text-red-800',
  ACTUALIZAR: 'bg-slate-100 text-slate-700',
  AGREGAR: 'bg-slate-100 text-slate-700',
};

/** La OC no trae PO5 (null). */
export const MAXIMO_INTEGRATION_NO_DATA = 'Sin dato';

/** PO5 como badge; null = "Sin dato"; un valor desconocido sale tal cual. */
export function maximoIntegrationBadge(status: string | null | undefined): MaximoBadge {
  if (!status) {
    return {
      label: MAXIMO_INTEGRATION_NO_DATA,
      className: 'bg-gray-50 text-gray-400',
      title: 'Integración con SAP (PO5): Maximo no trae el dato',
    };
  }
  const key = status.toUpperCase();
  const hint = MAXIMO_INTEGRATION_HINTS[key];
  return {
    label: MAXIMO_INTEGRATION_LABELS[key] ?? status,
    className: MAXIMO_INTEGRATION_CLASSES[key] ?? 'bg-gray-100 text-gray-700',
    title: `Integración con SAP (PO5): ${status}${hint ? ` — ${hint}` : ''}`,
  };
}

/**
 * K2: código de PO5 a partir de la etiqueta de la faceta (para el color del
 * chip). "Sin dato" → null; un valor desconocido sale tal cual. H23
 * (2026-10-05): una sola copia para Expeditación y Órdenes Maximo.
 */
export function maximoIntegrationCodeOf(label: string): string | null {
  return (
    Object.keys(MAXIMO_INTEGRATION_LABELS).find((code) => MAXIMO_INTEGRATION_LABELS[code] === label) ??
    (label === MAXIMO_INTEGRATION_NO_DATA ? null : label)
  );
}

export const EXPEDITING_SOURCE_LABELS: Record<ExpeditingSource, string> = {
  abent: 'ABENT',
  sap: 'SAP',
  maximo: 'Maximo',
};

/** E4: `capturo` = respaldo de SAP (ninguna OC de PRD trae comprador). */
export type BuyerKind = 'comprador' | 'capturo' | null;

/** "Capturó: X" cuando el comprador es el respaldo de SAP. */
export function buyerLabel(row: { buyer_name: string | null; buyer_kind: BuyerKind }): string | null {
  if (!row.buyer_name) return null;
  return row.buyer_kind === 'capturo' ? `Capturó: ${row.buyer_name}` : row.buyer_name;
}

export interface ExpeditingItem {
  /** null = OC de un ERP (solo lectura, sin acciones ni detalle). */
  purchase_order_id: string | null;
  source: ExpeditingSource;
  external_key: string;
  po_number: string;
  po_status: string | null;
  currency: string | null;
  requested_by: string | null;
  /** D1: OC de SAP que nació en Maximo (se muestra una sola vez, con este badge). */
  maximo_ponum: string | null;
  /** I2 (2026-09-30): PO de Maximo (la propia o la que originó la de SAP). */
  po_maximo?: string | null;
  /** I2: OC de SAP (la propia o la copia de una PO de Maximo). */
  oc_sap?: string | null;
  /** I1: estatus en Maximo y recepción (RECEIPTS; null = la OC no trae el dato). */
  maximo_status?: string | null;
  receipt_status?: string | null;
  /** K2 (2026-10-05): PO5 de Maximo, literal (null en ABENT, en la OC de SAP sola o sin dato). */
  integration_status?: string | null;
  /** I1: cerrada o cancelada en el otro sistema (null = sigue abierta). */
  closed_by?: ErpClosedBy | null;
  supplier: { id: string | null; legal_name: string; email: string | null } | null;
  /** G1 (2026-09-28): código del proveedor (SAP o efectivo de Maximo). */
  supplier_code?: string | null;
  /** G1: "en Maximo: …" cuando Maximo nombra distinto al proveedor. */
  supplier_note?: string | null;
  buyer: { id: string; full_name: string | null; email: string } | null;
  /**
   * E4 (2026-09-25): comprador a mostrar. ABENT: el de la OC; Maximo:
   * PURCHASEAGENT (alias o nombre); SAP migrada: el de Maximo; SAP propia:
   * quién la capturó (`capturo`, se muestra "Capturó: …").
   */
  buyer_name: string | null;
  buyer_kind: BuyerKind;
  requisition: { id: string; rq_number: string } | null;
  amount: number | null;
  expected_delivery_date: string | null;
  effective_expected_date: string | null;
  actual_delivery_date: string | null;
  delivery_status: DeliveryStatus;
  days_left: number | null;
  tracking: {
    id: string;
    current_status: string;
    alert_count: number;
    last_alert_sent: string | null;
    notes: string | null;
  } | null;
}

export interface DeliveryTrackingEvent {
  id: string;
  event_type:
    | 'seguimiento'
    | 'reprogramacion'
    | 'recepcion_parcial'
    | 'recepcion_total';
  comment: string | null;
  previous_expected_date: string | null;
  new_expected_date: string | null;
  received_date: string | null;
  quantity: number | null;
  created_by_name: string | null;
  created_at: string | null;
}

export interface ExpeditingAlert {
  id: string;
  alert_type: string;
  alert_date: string;
  sent_to: string[];
  sent_at: string | null;
}

export interface ExpeditingDetail extends ExpeditingItem {
  events: DeliveryTrackingEvent[];
  alerts: ExpeditingAlert[];
}

export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  sin_fecha: 'Sin fecha',
  en_tiempo: 'En tiempo',
  en_riesgo: 'En riesgo',
  retrasada: 'Retrasada',
  parcial: 'Parcial',
  entregada: 'Entregada',
  cancelada: 'Cancelada',
};

export const DELIVERY_STATUS_CLASSES: Record<DeliveryStatus, string> = {
  sin_fecha: 'bg-gray-100 text-gray-500',
  en_tiempo: 'bg-green-100 text-green-800',
  en_riesgo: 'bg-amber-100 text-amber-800',
  retrasada: 'bg-red-100 text-red-800',
  parcial: 'bg-orange-100 text-orange-800',
  entregada: 'bg-gray-200 text-gray-700',
  cancelada: 'bg-gray-100 text-gray-500 line-through',
};

export const DELIVERY_EVENT_LABELS: Record<
  DeliveryTrackingEvent['event_type'],
  string
> = {
  seguimiento: 'Seguimiento',
  reprogramacion: 'Reprogramacion',
  recepcion_parcial: 'Recepcion parcial',
  recepcion_total: 'Recepcion total',
};

/**
 * Chip aproximado para tablas que solo tienen la PO (sin tracking): misma
 * regla base del backend sobre las fechas de la orden. El dato exacto (con
 * reprogramaciones) lo da GET /compras/expeditacion.
 */
export function deriveDeliveryChip(po: {
  status: POStatus;
  expected_delivery_date: string | null;
  actual_delivery_date: string | null;
}): DeliveryStatus {
  if (po.status === 'entregada_completa' || po.actual_delivery_date) {
    return 'entregada';
  }
  if (po.status === 'entregada_parcial') return 'parcial';
  if (!po.expected_delivery_date) return 'sin_fecha';
  const daysLeft = Math.round(
    (new Date(po.expected_delivery_date).getTime() - Date.now()) / 86_400_000,
  );
  if (daysLeft < 0) return 'retrasada';
  if (daysLeft <= 15) return 'en_riesgo';
  return 'en_tiempo';
}

// ==========================================
// INTEGRACION SAP B1 (Fase INT-4) — lectura de staging
// Fuente: GET /sap/* (dominio) y GET /integrations/sap/* (sync).
// null en clasificacion/proceso/ahorro = SIN CAPTURAR en el ERP (la captura
// arranco el 2026-09-15 y es incremental): la UI muestra "No disponible",
// nunca 0 ni el placeholder "SELECCIONAR" (T10 / regla 6).
// ==========================================

export type SapSyncTarget =
  | 'purchase_orders'
  | 'purchase_requests'
  | 'business_partners'
  | 'approval_requests';

export type SapDocStatusKey = 'open' | 'close' | 'cancelled';

export interface SapPurchaseOrder {
  id: string;
  doc_entry: number;
  doc_num: number | null;
  doc_date: string | null;
  doc_due_date: string | null;
  update_date_source: string | null;
  document_status: string | null;
  /** Estatus DERIVADO (A6): cancelled manda sobre bost_Close. null = sin re-sync. */
  status_key: SapDocStatusKey | null;
  cancelled: boolean | null;
  authorization_status: string | null;
  closing_date: string | null;
  comments: string | null;
  card_code: string | null;
  card_name: string | null;
  /** Total con IVA en la moneda del documento. */
  doc_total: number | null;
  /**
   * K6 (2026-10-05): sin IVA = suma de las líneas en la moneda del
   * documento, solo si todas traen importe; null = "No disponible" (sin
   * líneas, alguna sin importe o sync anterior a 1.3.0; no se estima).
   */
  subtotal: number | null;
  currency: string | null;
  lines_total: number;
  lines_classified: number;
  ahorro_total: number | null;
  /**
   * Saldo disponible: lo que falta por recibir/facturar, con IVA y en la
   * moneda del documento. null = sin calcular (sync previo).
   */
  open_total: number | null;
  /** Usuario de SAP que capturó la OC (UserSign). */
  user_sign: number | null;
  created_by_name: string | null;
  /** PONUM de Maximo si la OC la creó la integración Maximo → SAP. */
  maximo_ponum: string | null;
  /** D1: la OC migrada existe en el staging de Maximo (se cuenta una vez en los totales). */
  maximo_po_exists: boolean;
  /** Solicitante en Maximo (REQUESTEDBY de su PR; nombre si hay alias, D6). */
  maximo_requested_by: string | null;
  base_request_entries: number[];
  /** Solicitantes de las solicitudes de las que nació la OC (vacío = sin solicitud). */
  requester_names: string[];
  /** E4: comprador de Maximo (OC migrada) o quién la capturó (`capturo`). */
  buyer_name: string | null;
  buyer_kind: BuyerKind;
  /**
   * Pedido de Ingrid (2026-12-01): qué se compra. La de su PO de Maximo
   * (migrada), sus Comentarios sin lo que agrega SAP ni referencias a una
   * PO, o la de su primera línea. null = ninguna; ausente con el api
   * anterior.
   */
  description?: string | null;
  description_source?: SapPoDescriptionSource | null;
  last_changed_at: string | null;
  last_seen_at: string;
}

/** De dónde salió la descripción de la OC de SAP. */
export type SapPoDescriptionSource = 'maximo' | 'comentarios' | 'linea';

export interface SapPurchaseRequest {
  id: string;
  doc_entry: number;
  doc_num: number | null;
  doc_date: string | null;
  doc_due_date: string | null;
  required_date: string | null;
  update_date_source: string | null;
  document_status: string | null;
  status_key: SapDocStatusKey | null;
  cancelled: boolean | null;
  authorization_status: string | null;
  closing_date: string | null;
  comments: string | null;
  requester: string | null;
  requester_name: string | null;
  doc_total: number | null;
  currency: string | null;
  lines_total: number;
  lines_classified: number;
  ahorro_total: number | null;
  last_changed_at: string | null;
  last_seen_at: string;
}

export interface SapDocumentLine {
  lineNum: number | null;
  itemCode: string | null;
  itemDescription: string | null;
  /** Sin IVA, en la moneda del documento. */
  lineTotal: number | null;
  currency: string | null;
  quantity: number | null;
  /** Cantidad aún no recibida/facturada. */
  openQuantity: number | null;
  lineStatus: 'open' | 'close' | null;
  /** Pendiente de la línea con IVA; 0 si está cerrada, null si no se sabe. */
  openTotal: number | null;
  clasGts: string | null;
  impAhorro: number | null;
  procComp: string | null;
}

export interface SapPurchaseOrderDetail {
  document: SapPurchaseOrder;
  lines: SapDocumentLine[];
  raw?: unknown; // solo llega para PURCHASE_ADMINS
}

export interface SapPurchaseRequestDetail {
  document: SapPurchaseRequest;
  lines: SapDocumentLine[];
  raw?: unknown;
}

export interface SapStatusCount {
  status: string | null;
  count: number;
}

export interface SapSyncRun {
  id: string;
  target: SapSyncTarget;
  triggered_by: 'cron' | 'manual';
  triggered_by_user_id: string | null;
  mode: 'full' | 'incremental';
  since_filter: string | null;
  started_at: string;
  finished_at: string | null;
  status: 'running' | 'success' | 'partial' | 'failed';
  pages_total: number | null;
  pages_ok: number;
  records_fetched: number;
  records_inserted: number;
  records_updated: number;
  /** L1: mismo documento en SAP re-mapeado por un mapper nuevo (no es cambio real). */
  records_remapped: number;
  records_unchanged: number;
  records_failed: number;
  error_summary: string | null;
  mapper_version: string;
}

/** L1: último full con status success de un target (manual o del cron). */
export interface SapLastFullRun {
  id: string;
  triggered_by: SapSyncRun['triggered_by'];
  started_at: string;
  finished_at: string | null;
}

export interface SapSyncStatus {
  enabled: boolean;
  intervalMinutes: number;
  pageSize: number;
  /**
   * L1: full diario de OC, solicitudes y proveedores (SAP no mueve UpdateDate
   * cuando otro documento cierra la OC o la solicitud). `at` = HH:MM en
   * `timeZone`; null = apagado. Opcional: un api anterior a L1 no lo manda.
   */
  fullDaily?: { at: string | null; timeZone: string; targets: SapSyncTarget[] };
  running: SapSyncTarget[];
  lastRuns: Record<SapSyncTarget, SapSyncRun | null>;
  /** L1: último full EXITOSO por target (null = nunca); opcional, como fullDaily. */
  lastFullSuccess?: Record<SapSyncTarget, SapLastFullRun | null>;
  counts: Record<SapSyncTarget, number>;
}

export interface SapSummaryLastRun {
  status: string;
  triggered_by: string;
  mode: string;
  started_at: string;
  finished_at: string | null;
  records_inserted: number;
  records_updated: number;
  records_unchanged: number;
  records_failed: number;
}

/**
 * K6 (2026-10-05): base de un monto de OC: con IVA (DocTotal de SAP,
 * TOTALCOST de Maximo) o sin IVA (suma de las líneas).
 */
export type MontoBase = 'con_iva' | 'sin_iva';

export interface CurrencyAmount {
  currency: string | null;
  total: number;
  count: number;
  /**
   * K6: solo en montos de OC (no en por recibir ni ahorro): suma sin IVA de
   * las OC que tienen subtotal y cuántas no lo tienen (no suman; no se
   * estima). CAPEX/OPEX trae solo `sin_subtotal` (H7, `ClasCurrencyAmount`).
   */
  subtotal?: number;
  sin_subtotal?: number;
}

/**
 * H7 (2026-10-05): CAPEX/OPEX por moneda (siempre sin IVA). `sin_subtotal` =
 * OC de Maximo de esa moneda sin subtotal (cuentan en `count`, no en
 * `total`); `monto_disponible` false = ninguna OC de la moneda trae el
 * monto: se pinta "<moneda> No disponible", no $0.
 */
export interface ClasCurrencyAmount extends CurrencyAmount {
  sin_subtotal: number;
  monto_disponible: boolean;
}

/** K6: monto de OC por moneda, con el subtotal sin IVA siempre presente. */
export interface OrderCurrencyAmount extends CurrencyAmount {
  subtotal: number;
  sin_subtotal: number;
}

/** `T` = OrderCurrencyAmount en las OC (K6: con su subtotal sin IVA). */
export interface SapEntitySummary<T extends CurrencyAmount = CurrencyAmount> {
  total: number;
  /** Conteo por estatus DERIVADO: 'open' | 'close' | 'cancelled'. */
  byStatus: SapStatusCount[];
  /**
   * K6: base de `montoTotal` y `montoPorMoneda`: OC = la del tablero (con
   * IVA hasta que conteste Ingrid); solicitudes = sin IVA.
   */
  montoBase: MontoBase;
  montoTotal: number;
  /** Montos por moneda (nunca sumados entre monedas). */
  montoPorMoneda: T[];
  /** Abiertas no canceladas ("por recibir"); K6: sin cambio y sin subtotal. */
  abiertas: { count: number; montoBase: MontoBase; montoPorMoneda: CurrencyAmount[] };
  linesTotal: number;
  linesClassified: number;
  docsConAhorro: number;
  /** null = sin base ("No disponible"), nunca 0. */
  diasPromedioGestion: number | null;
}

export interface SapSummary {
  syncEnabled: boolean;
  /** D4: año aplicado (null = todo). */
  year: number | null;
  /** D1: OC creadas desde Maximo (NumAtCard = PONUM) y cuántas existen allá. */
  migradas: { total: number; en_maximo: number };
  purchaseOrders: SapEntitySummary<OrderCurrencyAmount>;
  purchaseRequests: SapEntitySummary;
  approvalRequests: { total: number; pending: number };
  lastSync: {
    purchase_orders: SapSummaryLastRun | null;
    purchase_requests: SapSummaryLastRun | null;
    approval_requests: SapSummaryLastRun | null;
  };
}

// ── Cola de autorización de SAP (B5) — solo lectura ─────────────────────
export interface SapApprovalLine {
  stage_code: number | null;
  stage_name: string | null;
  user_id: number | null;
  user_name: string | null;
  status: string | null; // ardPending | ardApproved | ardNotApproved
  update_date: string | null;
}

export interface SapApprovalRequest {
  id: string;
  code: number;
  template_name: string | null;
  object_type: string | null;
  document_kind: 'purchase_order' | 'purchase_request' | 'other';
  is_draft: boolean | null;
  draft_entry: number | null;
  object_entry: number | null;
  status: string | null; // arsPending | arsApproved | arsNotApproved | arsGenerated
  remarks: string | null;
  current_stage_name: string | null;
  originator_name: string | null;
  creation_date: string | null;
  days_waiting: number | null;
  /** G5 (2026-09-28), con `approver`: días con ese aprobador desde que le llegó. */
  days_with_approver?: number | null;
  doc_num: number | null;
  doc_date: string | null;
  doc_total: number | null;
  currency: string | null;
  card_name: string | null;
  requester_name: string | null;
  approvers: SapApprovalLine[];
}

export const SAP_APPROVAL_STATUS_LABELS: Record<string, string> = {
  arsPending: 'Pendiente',
  arsApproved: 'Autorizada',
  arsNotApproved: 'Rechazada',
  arsGenerated: 'Generada',
};

export const SAP_APPROVAL_STATUS_CLASSES: Record<string, string> = {
  arsPending: 'bg-yellow-100 text-yellow-800',
  arsApproved: 'bg-green-100 text-green-800',
  arsNotApproved: 'bg-red-100 text-red-800',
  arsGenerated: 'bg-blue-100 text-blue-800',
};

export const SAP_APPROVAL_LINE_LABELS: Record<string, string> = {
  ardPending: 'Pendiente',
  ardApproved: 'Autorizó',
  ardNotApproved: 'Rechazó',
};

// ── Resumen del dashboard (A1) — GET /compras/dashboard/summary ─────────
export interface DashboardSourceCount {
  total: number;
  pendientes: number;
}
/** `T` = OrderCurrencyAmount en Órdenes (K6: con su subtotal sin IVA). */
export interface DashboardSourceOrders<T extends CurrencyAmount = CurrencyAmount> {
  count: number;
  monto_por_moneda: T[];
}
/**
 * G2 (2026-09-28): días de gestión de un sistema = de que se crea la RQ a
 * que se crea la OC. null = sin base ("No disponible", nunca 0).
 */
export interface GestionStats {
  promedio_dias: number | null;
  mediana_dias: number | null;
  /** OC con solicitud que entran al cálculo (N). */
  total: number;
  descartadas?: number;
  /** Maximo: OC sin solicitud (fuera del promedio). */
  sin_solicitud?: number;
  definicion?: string;
}
/** G3: RQ sin OC (pendientes de gestionar) y `sin_limite` = sin periodo. */
export interface DashboardPendingSource {
  total: number;
  pendientes: number | null;
  pendientes_sin_limite: number;
}
/**
 * K4 (2026-10-05): Maximo, una fila por PR. `total` = PR creadas en el
 * periodo (`pr_issue_date`); `pendientes` = APPR sin OC ni contrato, por
 * fecha de aprobación. null = ninguna PR trae estatus todavía (antes del
 * primer full), nunca 0; H8: también los `*_sin_limite` y, con año, `total`.
 * Aparte, sin sumarse: pendientes + de_contrato + aprobadas_con_oc = las
 * APPR del periodo.
 */
export interface DashboardMaximoPendingSource
  extends Omit<DashboardPendingSource, 'total' | 'pendientes_sin_limite'> {
  /** H8: null con año y sin base (la API lo cuenta como 0 en `solicitudes.total`). */
  total: number | null;
  pendientes_sin_limite: number | null;
  /** De `total`, las que llegaron a Compras (con primer APPR). */
  llegaron_a_compras: number | null;
  /** I8: APPR de contrato sin OC (la OC se genera en automático). */
  de_contrato: number | null;
  de_contrato_sin_limite: number | null;
  /** APPR que ya tienen OC, con o sin contrato (solo como dato). */
  aprobadas_con_oc: number | null;
  aprobadas_con_oc_sin_limite: number | null;
  /** WAPPR (todavía no llegan a Compras), por su emisión. */
  en_aprobacion: number | null;
  en_aprobacion_sin_limite: number | null;
}
export interface DashboardSummary {
  /** D4: año aplicado (null = todo). */
  anio: number | null;
  solicitudes: {
    total: number;
    pendientes: number;
    por_fuente: { sap: DashboardPendingSource; maximo: DashboardMaximoPendingSource; abent: DashboardSourceCount };
    /** G3: periodo de los pendientes (año elegido o últimos 12 meses). */
    pendientes_periodo: { desde: string; hasta: string | null };
  };
  /** G2: una definición por sistema. */
  dias_gestion: {
    sap: GestionStats;
    maximo: GestionStats;
    /** K4.3: dato secundario de Maximo, desde la aprobación de la PR (primer APPR). */
    maximo_desde_aprobacion: GestionStats;
    abent: number | null;
  };
  ordenes: {
    total: number;
    /** En la base de `monto_base`, con el subtotal sin IVA como dato secundario (K6). */
    monto_por_moneda: OrderCurrencyAmount[];
    por_fuente: {
      sap: DashboardSourceOrders<OrderCurrencyAmount>;
      maximo: DashboardSourceOrders<OrderCurrencyAmount>;
      /**
       * K6: base desconocida → subtotal 0 y todas en `sin_subtotal`; H10: con
       * la base sin IVA también total 0 (el front dice "No disponible", H7).
       */
      abent: DashboardSourceOrders<OrderCurrencyAmount>;
    };
    /** D1: OC de SAP creadas desde Maximo; `en_maximo` = descontadas del total. */
    migradas: { total: number; en_maximo: number };
    /** K6: base de `total` (con IVA hasta que conteste Ingrid) y su texto para tooltips. */
    monto_base: MontoBase;
    monto_nota: string;
  };
  por_recibir: {
    total: number;
    monto_por_moneda: CurrencyAmount[];
    por_fuente: { sap: DashboardSourceOrders; maximo: DashboardSourceOrders; abent: DashboardSourceOrders };
    /** K6: se queda con IVA, sin subtotal. */
    monto_base: MontoBase;
    monto_nota: string;
  };
  /** D4: desde cuándo hay datos y última sincronización exitosa. */
  datos: {
    sap_desde: string | null;
    maximo_desde: string | null;
    ultima_sync: { sap: string | null; maximo: string | null };
    anios: number[];
  };
  fuentes: { sap_sync_enabled: boolean; maximo_sync_enabled: boolean };
  generated_at: string;
}

/** D5 — GET /compras/dashboard/ordenes-kpis: ahorro acumulado y CAPEX/OPEX. */
export interface OrdersKpiSource {
  documentos: number;
  por_moneda: CurrencyAmount[];
}
export interface OrdersKpis {
  anio: number | null;
  ahorro: {
    disponible: boolean;
    documentos: number;
    por_moneda: CurrencyAmount[];
    por_fuente: { sap: OrdersKpiSource; maximo: OrdersKpiSource };
    /** M1 (2026-10-14): por moneda, la suma de las barras = `por_moneda`. */
    por_comprador: AhorroPorComprador[];
    nota: string;
    /** N3 (2026-10-16): primera OC con ahorro capturado de cada sistema (sin año). */
    desde?: { sap: string | null; maximo: string | null };
  };
  /**
   * N1 (2026-10-16): monto adjudicado sin IVA (la base de la tarjeta de
   * Órdenes del tablero). Opcional: un api anterior no lo trae.
   */
  adjudicado?: {
    disponible: boolean;
    documentos: number;
    por_moneda: AdjudicadoAmount[];
    por_fuente: {
      sap: { documentos: number; por_moneda: AdjudicadoAmount[] };
      maximo: { documentos: number; por_moneda: AdjudicadoAmount[] };
    };
    monto_base: 'sin_iva';
    nota: string;
  };
  /** N1: por persona, adjudicado y ahorro (de mayor a menor adjudicado en MXN). */
  compradores?: CompradorAdjudicado[];
  /** K6 (2026-10-05): montos sin IVA en las dos fuentes. */
  clasificacion: {
    disponible: boolean;
    capex: OrdersKpiClass;
    opex: OrdersKpiClass;
    nota: string;
  };
  /** M2 (2026-10-14): días de gestión (G2) por comprador, por sistema. */
  gestion_por_comprador: {
    /** Con menos OC en el periodo, el comprador va al final y sin destacar. */
    min_oc: number;
    sap: GestionPorCompradorSistema;
    maximo: GestionPorCompradorSistema & {
      definicion_secundaria: string;
      /** El dato secundario del tablero (`dias_gestion.maximo_desde_aprobacion`). */
      total_desde_aprobacion: GestionStats;
    };
    /** N2 (2026-10-16): SAP + Maximo por persona. Opcional: un api anterior no lo trae. */
    ambos?: {
      definicion: string;
      total: GestionAmbosStats;
      compradores: GestionAmbos[];
    };
  };
  /**
   * O3 (2026-10-26): desde cuándo vale el comprador de las gráficas y, con
   * "Todos" o un año anterior, el aviso. Opcional: un api anterior no lo trae.
   */
  comprador?: {
    desde_anio: number;
    aviso: string | null;
    /** Los marcados como compradores en SAP (constante del api). */
    compradores_sap?: string[];
  };
  generated_at: string;
}
/**
 * O3 (2026-10-26): a qué grupo va cada renglón de las gráficas por persona:
 * una persona compradora, "Sin comprador identificado" o "OC de contrato"
 * (los dos últimos en gris y al final). Opcional: un api anterior no lo trae
 * (entonces `comprador` null = sin comprador).
 */
export type GrupoComprador = 'persona' | 'sin_comprador' | 'contrato';
/**
 * M1 (2026-10-14, Ingrid): ahorro de un comprador (regla E4/F1: Maximo y la
 * OC de SAP que nació allá = PURCHASEAGENT o quien creó la OC; SAP = quien la
 * capturó). `comprador` null = "Sin comprador identificado"; `tipo`
 * 'capturo' = comprador inferido en `documentos_capturo` de sus OC.
 */
export interface AhorroPorComprador {
  comprador: string | null;
  grupo?: GrupoComprador;
  tipo: BuyerKind;
  /** OC con ahorro. */
  documentos: number;
  documentos_capturo: number;
  /** Por moneda, sin convertir. */
  por_moneda: CurrencyAmount[];
}
/**
 * M2 (2026-10-14): G2 de un comprador con la cuenta del tablero (promedio,
 * mediana y N). Maximo trae el dato secundario desde la aprobación.
 */
export interface GestionPorComprador {
  comprador: string | null;
  grupo?: GrupoComprador;
  tipo: BuyerKind;
  /** De las N, con comprador inferido. */
  documentos_capturo: number;
  promedio_dias: number | null;
  mediana_dias: number | null;
  /** N: OC que entran al promedio. */
  total: number;
  descartadas: number;
  /** Solo Maximo: OC sin solicitud. */
  sin_solicitud?: number;
  /** Solo Maximo. */
  desde_aprobacion?: { promedio_dias: number | null; mediana_dias: number | null; total: number };
}
/** N1: monto adjudicado de una moneda, sin IVA; las OC sin subtotal no suman. */
export interface AdjudicadoAmount {
  currency: string | null;
  total: number;
  count: number;
  sin_subtotal: number;
}
/**
 * N1 (2026-10-16): por persona, el monto adjudicado (sin IVA) y el ahorro
 * capturado; la persona se junta entre SAP y Maximo por su perfil.
 */
export interface CompradorAdjudicado {
  comprador: string | null;
  grupo?: GrupoComprador;
  tipo: BuyerKind;
  /** OC adjudicadas del periodo. */
  documentos: number;
  documentos_capturo: number;
  adjudicado: AdjudicadoAmount[];
  ahorro: { documentos: number; por_moneda: CurrencyAmount[] };
}
/** N2: promedio y mediana de los días de cada OC de los dos sistemas. */
export interface GestionAmbosStats {
  promedio_dias: number | null;
  mediana_dias: number | null;
  /** N = OC de SAP + OC de Maximo. */
  total: number;
  sap: number;
  maximo: number;
}
export interface GestionAmbos extends GestionAmbosStats {
  comprador: string | null;
  grupo?: GrupoComprador;
  tipo: BuyerKind;
  documentos_capturo: number;
}
export interface GestionPorCompradorSistema {
  definicion: string;
  /** El mismo G2 del tablero (`summary.dias_gestion`), sin la definición. */
  total: GestionStats;
  compradores: GestionPorComprador[];
}
/**
 * K6: CAPEX u OPEX. `sin_subtotal` = OC de Maximo clasificadas sin
 * subtotal: cuentan en `documentos`, no en el monto. H7: por moneda, con
 * `monto_disponible` (combinado y Maximo; SAP no cambia).
 */
export interface OrdersKpiClass {
  por_moneda: ClasCurrencyAmount[];
  documentos: number;
  sin_subtotal: number;
  por_fuente: {
    sap: OrdersKpiSource;
    maximo: { documentos: number; por_moneda: ClasCurrencyAmount[]; sin_subtotal: number };
  };
}

/** D6 — equivalencias de usuarios de SAP/Maximo (/compras/erp-aliases). */
export type ErpAliasSystem = 'sap' | 'maximo';
export interface ErpAlias {
  id: string;
  system: ErpAliasSystem;
  code: string;
  display_name: string;
  profile_id: string | null;
  profile: { full_name: string | null; email: string } | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
export const ERP_ALIAS_SYSTEM_LABELS: Record<ErpAliasSystem, string> = {
  sap: 'SAP',
  maximo: 'Maximo',
};

/** GET /compras/reportes/tiempos-aprobacion */
export interface ApprovalTimesReport {
  maximo: {
    ordenes: { promedio_dias: number | null; total: number };
    /**
     * `aprobador` = nombre (alias D6) o el usuario de Maximo; `usuario` = código.
     * G6: cada aprobación del historial (todos los niveles), días desde que le llegó.
     */
    ordenes_por_aprobador: Array<{ aprobador: string; usuario: string | null; promedio_dias: number; total: number; niveles?: string[] }>;
    contratos: { promedio_dias: number | null; total: number };
  };
  sap: {
    /** D3: gestión de OC = fecha de la OC − fecha de su solicitud de pedido. */
    gestion_oc: { promedio_dias: number | null; total: number; descartadas: number; definicion: string };
    solicitudes_autorizadas: { promedio_dias: number | null; total: number };
    por_aprobador: Array<{ aprobador: string; usuario: string | null; promedio_dias: number; total: number }>;
    pendientes: { total: number; dias_esperando_promedio: number | null };
    pendientes_por_aprobador: Array<{
      aprobador: string;
      usuario: string | null;
      pendientes: number;
      dias_esperando_max: number | null;
      dias_esperando_promedio: number | null;
    }>;
  };
  maximo_pendientes: {
    total: number;
    dias_esperando_max: number | null;
    dias_esperando_promedio: number | null;
  };
  /** D6: `erp_usuarios` = usuarios SAP/Maximo ligados a los perfiles del nivel; `sap_pendientes` = autorizaciones que tienen en SAP. */
  abent_niveles: Array<{
    level: number;
    role: string;
    aprobadores: string[];
    erp_usuarios: Array<{ system: ErpAliasSystem; code: string }>;
    sap_pendientes: number;
  }>;
}

// Estatus de documento de SAP (bost_*): etiquetas y colores conocidos;
// cualquier otro valor se muestra tal cual con badge neutro.
export const SAP_STATUS_LABELS: Record<string, string> = {
  bost_Open: 'Abierta',
  bost_Close: 'Cerrada',
  // Estatus DERIVADOS (A6): cancelled manda sobre bost_Close
  open: 'Abierta',
  close: 'Cerrada',
  cancelled: 'Cancelada',
};

export const SAP_STATUS_BADGE_CLASSES: Record<string, string> = {
  bost_Open: 'bg-green-100 text-green-800',
  bost_Close: 'bg-gray-200 text-gray-700',
  open: 'bg-green-100 text-green-800',
  close: 'bg-gray-200 text-gray-700',
  cancelled: 'bg-red-100 text-red-800',
};

/** Opciones del filtro multi-estatus de SAP (A5/A6). */
export const SAP_STATUS_OPTIONS: Array<{ value: SapDocStatusKey; label: string }> = [
  { value: 'open', label: 'Abierta' },
  { value: 'close', label: 'Cerrada' },
  { value: 'cancelled', label: 'Cancelada' },
];

export function sapStatusLabel(status: string | null): string {
  return (status && SAP_STATUS_LABELS[status]) || (status ?? 'Sin estatus');
}

export function sapStatusBadgeClass(status: string | null): string {
  return (
    (status && SAP_STATUS_BADGE_CLASSES[status]) || 'bg-gray-100 text-gray-800'
  );
}

/** Estatus a mostrar de un documento SAP: el derivado si ya se sincronizó. */
export function sapDocStatus(doc: {
  status_key: SapDocStatusKey | null;
  document_status: string | null;
}): string | null {
  return doc.status_key ?? doc.document_status;
}

export const SAP_TARGET_LABELS: Record<SapSyncTarget, string> = {
  purchase_orders: 'Órdenes (OC)',
  purchase_requests: 'Solicitudes de Pedido',
  business_partners: 'Proveedores',
  approval_requests: 'Cola de autorización',
};

export const SAP_RUN_MODE_LABELS: Record<SapSyncRun['mode'], string> = {
  full: 'Completa',
  incremental: 'Incremental',
};

// ── G5/G6 (reunión con Ingrid 2026-09-28): aprobaciones por persona ─────────

/** GET /compras/reportes/aprobadores — días desde que el documento LE LLEGÓ. */
export interface ApproverRow {
  aprobador: string;
  usuario: string;
  aprobadas: {
    total: number;
    dias_promedio: number | null;
    dias_mediana: number | null;
    dias_max: number | null;
  };
  /** null = el sistema no registra rechazos por aprobador (Maximo). */
  rechazadas: number | null;
  /** null = no se sabe a quién le toca (Maximo: se ve por nivel). */
  pendientes: { total: number; dias_promedio: number | null; dias_max: number | null } | null;
  /** Maximo: niveles en los que aprobó. */
  niveles?: string[];
}
export interface MaximoLevelTimes {
  nivel: string;
  aprobaciones: number;
  dias_promedio: number | null;
  dias_mediana: number | null;
}
export interface AprobadoresReport {
  periodo: { from: string; to: string };
  sap: ApproverRow[];
  maximo: ApproverRow[];
  maximo_niveles: MaximoLevelTimes[];
  definiciones: { sap: string; maximo: string };
}

/** GET /compras/reportes/cadena-maximo — OC de Maximo en aprobación hoy. */
export interface MaximoHabitualApprover {
  usuario: string;
  nombre: string;
  veces: number;
}
export interface MaximoPendingOrder {
  ponum: string;
  descripcion: string | null;
  estatus: string | null;
  estatus_etiqueta: string;
  nivel: number | null;
  /** L3: el nivel que espera con su titular ("Nivel 2 · Miguel Ángel Ortiz García") o "Aprobación final". */
  nivel_etiqueta: string;
  proveedor: string | null;
  proveedor_codigo: string | null;
  proveedor_nota: string | null;
  monto: number | null;
  moneda: string | null;
  desde: string | null;
  dias: number | null;
  aprobadores_habituales: MaximoHabitualApprover[];
}
export interface CadenaMaximo {
  total: number;
  truncado: boolean;
  por_nivel: Array<{
    nivel: number | null;
    etiqueta: string;
    pendientes: number;
    dias_max: number | null;
    dias_promedio: number | null;
    aprobadores_habituales: MaximoHabitualApprover[];
  }>;
  ordenes: MaximoPendingOrder[];
  nota: string;
}

/** G5: link a Aprobaciones con los pendientes de un aprobador. */
export function approverHref(system: 'sap' | 'maximo', usuario: string): string {
  return `/compras/aprobaciones?tab=${system === 'sap' ? 'sap' : 'maximo'}&aprobador=${encodeURIComponent(usuario)}`;
}
