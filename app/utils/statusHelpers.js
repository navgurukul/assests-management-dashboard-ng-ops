/**
 * Status Chip Helper Utilities
 *
 * Centralised color-mapping and chip-styling utilities used by every
 * table / list / tab across the app.  All chips use `rounded-full` so
 * they render in capsule form.
 */

// ---------------------------------------------------------------------------
// Base chip class – capsule form, used everywhere
// ---------------------------------------------------------------------------
export const CHIP_CLASSES =
  'px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] md:text-[10px] font-semibold inline-flex items-center justify-center text-center';
// ---------------------------------------------------------------------------
// Internal normalizer: uppercase + collapse spaces/hyphens to underscore
// e.g.  "In Stock" → "IN_STOCK"   "in-progress" → "IN_PROGRESS"
// ---------------------------------------------------------------------------
const normalize = (value) =>
  value?.toString().toUpperCase().replace(/[\s-]+/g, '_') ?? '';

// ---------------------------------------------------------------------------
// Color maps (normalised keys)
// ---------------------------------------------------------------------------

/** Covers ticket, asset, allocation, component, consignment statuses */
const STATUS_COLOR_MAP = {
  // Ticket
  RAISED: 'bg-orange-100 text-orange-800',
  OPEN: 'bg-orange-100 text-orange-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  PENDING_APPROVAL: 'bg-yellow-100 text-yellow-800',
  WAITING_FOR_APPROVAL: 'bg-yellow-100 text-yellow-800',
  APPROVED: 'bg-blue-100 text-blue-800',
  IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
  CONSIGNMENT_CREATED: 'bg-indigo-100 text-indigo-800',
  CONSIGNMENT_DISPATCHED: 'bg-amber-100 text-amber-800',
  CONSIGNMENT_DELIVERED: 'bg-green-100 text-green-800',
  RESOLVED: 'bg-blue-100 text-blue-800',
  CLOSED: 'bg-slate-200 text-slate-800',
  ESCALATED: 'bg-orange-100 text-orange-800',
  OVERDUE: 'bg-red-100 text-red-800',
  REJECTED: 'bg-red-100 text-red-800',
  CANCELLED: 'bg-red-100 text-red-800',
  COMPLETED: 'bg-green-100 text-green-800',

  // Ticket details status
  ASSIGNED: 'bg-violet-100 text-violet-800',
  DEVICE_ALLOCATED: 'bg-cyan-100 text-cyan-800',

  // Allocation 
  ALLOCATED: 'bg-green-100 text-green-800',
  ALLOCATION_COMPLETED: 'bg-slate-200 text-slate-800',
  ACTIVE: 'bg-green-100 text-green-800',
  NO_ALLOCATION: 'bg-yellow-100 text-yellow-800',

  // Asset 
  ALLOCATION: 'bg-green-100 text-green-800',
  ASSET_CREATED: 'bg-indigo-100 text-indigo-800',
  ASSET_UPDATE: 'bg-sky-100 text-sky-800',
  LEASE_EXTENSION_CREATED: 'bg-amber-100 text-amber-800',
  LEASE_EXTENSION: 'bg-gray-100 text-gray-800',
  RETURN_REQUESTED: 'bg-amber-100 text-amber-800',
  RETURN_ACCEPTED: 'bg-green-100 text-green-800',
  TRANSFER: 'bg-blue-100 text-blue-800',
  ACCEPTED: 'bg-green-100 text-green-800',
  IN_STOCK: 'bg-blue-100 text-blue-800',
  AVAILABLE: 'bg-blue-100 text-blue-800',
  REPAIR: 'bg-orange-100 text-orange-800',
  UNDER_REPAIR: 'bg-orange-100 text-orange-800',
  IN_REPAIR: 'bg-orange-100 text-orange-800',
  REPAIR_COMPLETED: 'bg-green-100 text-green-800',
  PARTED_OUT: 'bg-orange-100 text-orange-800',
  DISPOSED: 'bg-purple-100 text-purple-800',
  SCRAP: 'bg-red-100 text-red-800',
  SCRAPPED: 'bg-red-100 text-red-800',
  RETIRED: 'bg-gray-100 text-gray-800',
  RETURNED: 'bg-gray-100 text-gray-800',

  // Component
  INSTALLED: 'bg-indigo-100 text-indigo-800',
  UNDER_TESTING: 'bg-yellow-100 text-yellow-800',
  FAULTY: 'bg-red-100 text-red-800',
  WORKING: 'bg-green-100 text-green-800',

  // Consignment
  DRAFT: 'bg-gray-100 text-gray-800',
  DISPATCHED: 'bg-amber-100 text-amber-800',
  DELIVERED: 'bg-green-100 text-green-800',
  SHIPPED: 'bg-purple-100 text-purple-800',
  IN_TRANSIT: 'bg-blue-100 text-blue-800',
  RECEIVED: 'bg-teal-100 text-teal-800',
  LOST: 'bg-red-100 text-red-800',
  DAMAGED: 'bg-red-100 text-red-800',
};

const PRIORITY_COLOR_MAP = {
  LOW: 'bg-green-100 text-green-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  HIGH: 'bg-red-100 text-red-800',
  CRITICAL: 'bg-red-100 text-red-800',
};

const CONDITION_COLOR_MAP = {
  NEW: 'bg-blue-100 text-blue-800',
  LIKE_NEW: 'bg-teal-100 text-teal-800',
  GOOD: 'bg-green-100 text-green-800',
  FAIR: 'bg-amber-100 text-amber-800',
  POOR: 'bg-orange-100 text-orange-800',
  NOT_WORKING: 'bg-red-100 text-red-800',
  WORKING: 'bg-green-100 text-green-800',
  DAMAGED: 'bg-orange-100 text-orange-800',
  FAULTY: 'bg-red-100 text-red-800',
  NEEDS_REPAIR: 'bg-yellow-100 text-yellow-800',
  MINOR_ISSUES: 'bg-yellow-100 text-yellow-800',
};

// Maintenance Health Status
const HEALTH_STATUS_COLOR_MAP = {
  HEALTHY: 'bg-green-100 text-green-800',
  SERVICE_DUE: 'bg-yellow-100 text-yellow-800',
  INSPECTION_DUE: 'bg-amber-100 text-amber-800',
  NEED_ATTENTION: 'bg-red-100 text-red-800',
};

const ALLOCATION_TYPE_COLOR_MAP = {
  CAMPUS: 'bg-purple-100 text-purple-800',
  USER: 'bg-cyan-100 text-cyan-800',
  REMOTE: 'bg-blue-100 text-blue-800',
};

const ALLOCATION_REASON_COLOR_MAP = {
  JOINER: 'bg-blue-50 text-blue-700',
  REPAIR: 'bg-red-50 text-red-700',
  REPLACEMENT: 'bg-orange-50 text-orange-700',
  LOANER: 'bg-purple-50 text-purple-700',
};

const DEVICE_MODE_COLOR_MAP = {
  BULK: 'bg-indigo-50 text-indigo-700',
  SINGLE: 'bg-sky-50 text-sky-700',
  MANUAL: 'bg-teal-50 text-teal-700',
};

// ---------------------------------------------------------------------------
// Generic resolver
// ---------------------------------------------------------------------------

/**
 * Returns Tailwind colour classes for a chip.
 *
 * @param {string} value    - The chip label (raw, any casing / spacing)
 * @param {Object} colorMap - Map of **normalised** keys → Tailwind classes
 * @returns {string} Tailwind bg + text classes
 */
export const getChipColor = (value, colorMap) => {
  if (!value) return 'bg-gray-100 text-gray-800';
  return colorMap[normalize(value)] || 'bg-gray-100 text-gray-800';
};

// ---------------------------------------------------------------------------
// Convenience wrappers (one per semantic domain)
// ---------------------------------------------------------------------------

export const getStatusChipColor = (value) => getChipColor(value, STATUS_COLOR_MAP);
export const getPriorityChipColor = (value) => getChipColor(value, PRIORITY_COLOR_MAP);
export const getConditionChipColor = (value) => getChipColor(value, CONDITION_COLOR_MAP);
export const getHealthStatusChipColor = (value) => getChipColor(value, HEALTH_STATUS_COLOR_MAP);
export const getAllocationTypeChipColor = (value) => getChipColor(value, ALLOCATION_TYPE_COLOR_MAP);
export const getAllocationReasonChipColor = (value) => getChipColor(value, ALLOCATION_REASON_COLOR_MAP);
export const getDeviceModeChipColor = (value) => getChipColor(value, DEVICE_MODE_COLOR_MAP);
