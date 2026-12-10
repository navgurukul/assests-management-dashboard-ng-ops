/**
 * Data Transformation Utilities
 * 
 * This file contains reusable functions for transforming API data
 * into table-friendly formats used across Assets, Components, and Allocations.
 */

/**
 * Build spec label from processor, RAM, and storage
 * Used when API returns null for specLabel
 * @param {object} asset - Raw asset data
 * @returns {string} Combined spec label or 'N/A'
 */
export const buildSpecLabel = (asset) => {
  const parts = [];
  if (asset.processor) parts.push(asset.processor);
  if (asset.ramSizeGB) parts.push(`${asset.ramSizeGB}GB`);
  if (asset.storageSizeGB) parts.push(`${asset.storageSizeGB}GB`);
  return parts.length > 0 ? parts.join(' / ') : 'N/A';
};

/**
 * Format asset status codes to readable text
 * @param {string} status - Status code from API
 * @returns {string} Readable status text
 */
export const formatAssetStatus = (status) => {
  const statusMap = {
    'IN_STOCK': 'In Stock',
    'ALLOCATED': 'Allocated',
    'REPAIR': 'Under Repair',
    'SCRAP': 'Scrap',
    'PARTED_OUT': 'Parted Out',
    'DISPOSED': 'Disposed',
  };
  return statusMap[status] || status || 'N/A';
};

/**
 * Format component status codes to readable text
 * @param {string} status - Status code from API
 * @returns {string} Readable status text
 */
export const formatComponentStatus = (status) => {
  const statusMap = {
    'IN_STOCK': 'In Stock',
    'INSTALLED': 'Installed',
    'SCRAP': 'Scrap',
  };
  return statusMap[status] || status || 'N/A';
};

/**
 * Format condition codes to readable text
 * @param {string} condition - Condition code from API
 * @returns {string} Readable condition text
 */
export const formatCondition = (condition) => {
  const conditionMap = {
    'NEW': 'New',
    'LIKE_NEW': 'Like New',
    'GOOD': 'Good',
    'FAIR': 'Fair',
    'POOR': 'Poor',
    'NOT_WORKING': 'Not Working',
    'WORKING': 'Working',
    'DAMAGED': 'Damaged',
    'FAULTY': 'Faulty',
  };
  return conditionMap[condition] || condition || 'N/A';
};

/**
 * Format source type codes to readable text
 * @param {string} sourceType - Source type code from API
 * @returns {string} Readable source type text
 */
export const formatSourceType = (sourceType) => {
  const sourceTypeMap = {
    'PURCHASED': 'Purchased',
    'DONATED': 'Donated',
    'PERSONAL': 'Personal',
    'LEASED': 'Leased',
    'NEW_PURCHASE': 'New Purchase',
    'EXTRACTED': 'Extracted',
  };
  return sourceTypeMap[sourceType] || sourceType || 'N/A';
};

export const formatSnakeCaseToTitle = (text) => {
  if (!text) return 'N/A';
  return text.replace(/_/g, ' ').toUpperCase();
};


export const formatAllocationReason = (reason) => {
  const reasonMap = {
    'JOINER': 'Joiner',
    'REPAIR': 'Repair',
    'REPLACEMENT': 'Replacement',
    'LOANER': 'Loaner',
  };
  return reasonMap[reason] || reason || 'N/A';
};

/**
 * Format date string to locale date string
 * @param {string} dateString - ISO date string from API
 * @returns {string} Formatted date string or 'N/A'
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    return new Date(dateString).toLocaleDateString();
  } catch (error) {
    return 'N/A';
  }
};

/**
 * Format currency value with rupee symbol
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string or 'N/A'
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return 'N/A';
  return `₹${amount.toLocaleString()}`;
};

/**
 * Format storage size with GB unit
 * @param {number} sizeGB - Size in GB
 * @returns {string} Formatted size string or 'N/A'
 */
export const formatStorageSize = (sizeGB) => {
  if (!sizeGB) return 'N/A';
  return `${sizeGB} GB`;
};


export const getNestedValue = (obj, path, fallback = 'N/A') => {
  if (!obj || !path) return fallback;
  
  const value = path.split('.').reduce((acc, part) => {
    return acc && acc[part] !== undefined ? acc[part] : null;
  }, obj);
  
  return value || fallback;
};

/**
 * Transform asset data for table display
 * @param {object} asset - Raw asset data from API
 * @returns {object} Transformed asset data
 */
export const transformAssetForTable = (asset) => {
  return {
    id: asset.id,
    assetTag: asset.assetTag,
    category: asset.assetType?.assetCategory?.name || asset.assetType?.category || 'N/A',
    type: getNestedValue(asset, 'assetType.name', 'Unknown'),
    brand: asset.brand || 'N/A',
    model: asset.model || 'N/A',
    campus: getNestedValue(asset, 'campus.name'),
    status: formatAssetStatus(asset.status),
    location: getNestedValue(asset, 'location.name'),
    processor: asset.processor || 'N/A',
    ramSizeGB: formatStorageSize(asset.ramSizeGB),
    storageSizeGB: formatStorageSize(asset.storageSizeGB),
    serialNumber: asset.serialNumber || 'N/A',
    condition: formatCondition(asset.condition),
    sourceType: formatSourceType(asset.sourceType),
    ownedBy: asset.ownedBy || 'N/A',
    purchaseDate: formatDate(asset.purchaseDate),
    cost: formatCurrency(asset.cost),
    serviceDate: formatDate(asset.serviceDate),
    charger: asset.charger,
    bag: asset.bag,
    specLabel: asset.specLabel || buildSpecLabel(asset),
    sourceBy: asset.sourceBy || 'N/A',
    notes: asset.notes || 'N/A',
    healthStatus: asset.maintenanceHistory?.healthStatus || null,
    nextServiceDate: asset.maintenanceHistory?.nextServiceDate 
      ? formatDate(asset.maintenanceHistory.nextServiceDate) 
      : 'N/A',
    createdAt: formatDate(asset.createdAt),
    updatedAt: formatDate(asset.updatedAt),
    // Extract allocated user details if allocation exists
    allocatedTo: asset.allocation?.user ? {
      firstName: asset.allocation.user.firstName,
      lastName: asset.allocation.user.lastName,
      email: asset.allocation.user.email,
    } : null,
    // Store full asset data for details page
    assetData: asset,
  };
};

/**
 * Transform component data for table display
 * @param {object} component - Raw component data from API
 * @returns {object} Transformed component data
 */
export const transformComponentForTable = (component) => {
  return {
    id: component.id,
    componentTag: component.componentTag || 'N/A',
    type: getNestedValue(component, 'componentType.name'),
    brand: component.brand || 'N/A',
    model: component.model || 'N/A',
    specifications: component.specifications || 'N/A',
    serialNumber: component.serialNumber || 'N/A',
    source: formatSourceType(component.source),
    status: formatComponentStatus(component.status),
    condition: formatCondition(component.condition),
    campus: getNestedValue(component, 'campus.campusName') || getNestedValue(component, 'campus.name'),
    location: getNestedValue(component, 'location.name'),
    storage: component.storageId || getNestedValue(component, 'storage.name'),
    shelfNumber: component.shelfNumber || 'N/A',
    purchaseDate: formatDate(getNestedValue(component, 'purchaseDetails.purchaseDate', null)),
    purchasePrice: formatCurrency(getNestedValue(component, 'purchaseDetails.purchasePrice', null)),
    warrantyExpiryDate: formatDate(getNestedValue(component, 'purchaseDetails.warrantyExpiryDate', null)),
    vendorName: getNestedValue(component, 'purchaseDetails.vendorName'),
    ownedBy: component.ownedBy || 'N/A',
    notes: component.notes || 'N/A',
    conditionNotes: component.conditionNotes || 'N/A',
    createdAt: formatDate(component.createdAt),
    updatedAt: formatDate(component.updatedAt),
    // Store full component data for details page
    componentData: component,
  };
};


export const transformAllocationForTable = (allocation) => {
  // Try multiple possible field paths for user name
  const userName = getNestedValue(allocation, 'user.name', null) ||
                   getNestedValue(allocation, 'user.userName', null) ||
                   getNestedValue(allocation, 'user.fullName', null) ||
                   getNestedValue(allocation, 'user.email', null) ||
                   allocation.userName ||
                   allocation.requestRaisedBy ||
                   'N/A';
  
  // Handle asset display - supports both single asset and multiple assets
  let assetDisplay = 'N/A';
  const firstAsset = Array.isArray(allocation.assets) && allocation.assets.length > 0 ? allocation.assets[0] : null;
  if (firstAsset) {
    assetDisplay = allocation.assets.length === 1
      ? (firstAsset.assetTag || firstAsset.id || 'N/A')
      : `${allocation.assets.length} Assets`;
  } else if (allocation.assetIds && Array.isArray(allocation.assetIds) && allocation.assetIds.length > 0) {
    assetDisplay = allocation.assetIds.length === 1
      ? allocation.assetIds[0]
      : `${allocation.assetIds.length} Assets`;
  } else if (allocation.asset?.assetTag) {
    assetDisplay = allocation.asset.assetTag;
  } else if (allocation.assetId) {
    assetDisplay = allocation.assetId;
  }

  // Brand + Model from first asset
  const brandModel = firstAsset
    ? [firstAsset.brand, firstAsset.model].filter(Boolean).join(' ')
    : 'N/A';
  
  // Format campus display — prefer nested object name, fallback to ID
  const sourceCampus = getNestedValue(allocation, 'sourceCampus.campusName', null) ||
                       getNestedValue(allocation, 'sourceCampus.name', null) ||
                       allocation.sourceCampusId || 'N/A';

  const destinationCampus = getNestedValue(allocation, 'destinationCampus.campusName', null) ||
                             getNestedValue(allocation, 'destinationCampus.name', null) ||
                             allocation.destinationCampusId || 'N/A';

  return {
    id: allocation.id,
    allocationId: allocation.id || 'N/A',
    assetTag: assetDisplay,
    brandModel: brandModel || 'N/A',
    allocationType: allocation.allocationType || 'N/A',
    userName: userName,
    startDate: formatDate(allocation.createdAt || allocation.startDate),
    endDate: allocation.status === 'ACTIVE' ? 'Active' : formatDate(allocation.updatedAt || allocation.endDate),
    reason: formatAllocationReason(allocation.allocationReason),
    status: allocation.status || 'N/A',
    isActive: allocation.status === 'ACTIVE' || allocation.status === 'ALLOCATED',
    assetCount: allocation.assetIds?.length || 1,
    assetIds: allocation.assetIds || [],
    deviceSelectionMode: allocation.deviceSelectionMode || 'N/A',
    sourceCampus,
    destinationCampus,
    isTemporary: allocation.isTemporary ? 'Yes' : 'No',
    expectedReturnDate: allocation.expectedReturnDate ? formatDate(allocation.expectedReturnDate) : 'N/A',
    ticketId: allocation.ticketId || 'N/A',
    notes: allocation.notes || 'N/A',
    createdAt: formatDate(allocation.createdAt),
    // Store full allocation data
    allocationData: allocation,
  };
};

/**
 * Format consignment status codes to readable text
 * Supported statuses: draft, dispatched, delivered
 * @param {string} status - Status code from API
 * @returns {string} Readable status text
 */
export const formatConsignmentStatus = (status) => {
  const statusMap = {
    'DRAFT': 'Draft',
    'draft': 'Draft',
    'PENDING': 'Pending',
    'pending': 'Pending',
    'DISPATCHED': 'Dispatched',
    'dispatched': 'Dispatched',
    'SHIPPED': 'Shipped',
    'shipped': 'Shipped',
    'IN_TRANSIT': 'In Transit',
    'in_transit': 'In Transit',
    'DELIVERED': 'Delivered',
    'delivered': 'Delivered',
    'RECEIVED': 'Received',
    'received': 'Received',
    'LOST': 'Lost',
    'lost': 'Lost',
    'DAMAGED': 'Damaged',
    'damaged': 'Damaged',
  };
  return statusMap[status] || status || 'N/A';
};

/**
 * Transform consignment data for table display
 * @param {object} consignment - Raw consignment data from API
 * @returns {object} Transformed consignment data
 */
export const transformConsignmentForTable = (consignment) => {
  const allocationUser = getNestedValue(consignment, 'allocation.user', null);
  const normalizedAllocatedTo = (() => {
    if (allocationUser && typeof allocationUser === 'object') {
      const fullName = `${allocationUser.firstName || ''} ${allocationUser.lastName || ''}`.trim();
      return {
        name:
          allocationUser.name ||
          fullName ||
          allocationUser.username ||
          allocationUser.email ||
          allocationUser.id ||
          '-',
        email: allocationUser.email || '',
      };
    }

    if (consignment.allocatedTo && typeof consignment.allocatedTo === 'object') {
      return consignment.allocatedTo;
    }

    if (consignment.assignedTo && typeof consignment.assignedTo === 'object') {
      return consignment.assignedTo;
    }

    if (typeof consignment.allocatedTo === 'string' && consignment.allocatedTo.trim()) {
      return { name: consignment.allocatedTo.trim(), email: '' };
    }

    if (typeof consignment.assignedTo === 'string' && consignment.assignedTo.trim()) {
      return { name: consignment.assignedTo.trim(), email: '' };
    }

    return null;
  })();

  return {
    id: consignment.id,
    consignmentCode: consignment.consignmentCode || consignment.code || `CON-${consignment.id}`,
    status: formatConsignmentStatus(consignment.status),
    allocationCode: getNestedValue(consignment, 'allocation.allocationCode') || consignment.allocationCode || 'N/A',
    courierService:
      consignment.inPerson === true
        ? 'In Person'
        : (consignment.courierPartnerName ||
            consignment.courierName ||
            getNestedValue(consignment, 'courierService.name') ||
            consignment.courierServiceName ||
            'N/A'),
    source: consignment.source || getNestedValue(consignment, 'allocation.sourceCampus.name') || 'N/A',
    destination: consignment.destination || getNestedValue(consignment, 'allocation.destinationCampus.name') || 'N/A',
    shippedAt: formatDate(consignment.shippedAt),
    estimatedDeliveryDate: formatDate(consignment.estimatedDeliveryDate),
    deliveredAt: consignment.deliveredAt ? formatDate(consignment.deliveredAt) : 'Not delivered',
    trackingId: consignment.trackingNumber || consignment.trackingId || 'N/A',
    assetCount: consignment.assets?.length || consignment.assetCount || 0,
    allocatedTo: normalizedAllocatedTo,
    createdBy: getNestedValue(consignment, 'createdBy.name') || 'N/A',
    createdAt: formatDate(consignment.createdAt),
    updatedAt: formatDate(consignment.updatedAt),
    // Store full consignment data for details page
    consignmentData: consignment,
  };
};

