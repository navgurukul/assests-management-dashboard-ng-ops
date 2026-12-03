const config = {
  // API Configuration
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://asset-dashboard.navgurukul.org/api',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://asset-dashboard.navgurukul.org',
  
  // API Endpoints
  endpoints: {
    // Components
    components: {
      list: '/components',
      create: '/components',
      update: (id) => `/components/${id}`,
      delete: (id) => `/components/${id}`,
      details: (id) => `/components/${id}`,
      addDocuments: (id) => `/components/${id}/documents`,
      install: (id) => `/components/${id}/install`,
      remove: (id) => `/components/${id}/remove`,
    },
    
    // Assets
    assets: {
      list: '/assets',
      create: '/assets',
      bulkCreate: '/assets/bulk',
      update: (id) => `/assets/${id}`,
      updateDetails: (id) => `/assets/details/${id}`,
      delete: (id) => `/assets/${id}`,
      details: (id) => `/assets/${id}`,
      repair: (id) => `/assets/${id}/repair`,
      scrap: (id) => `/assets/${id}/scrap`,
      dispose: (id) => `/assets/${id}/disposed`,
      consolidatedByCampus: '/assets/consolidated-data/by-campus',
      categoryAndType: '/assets/category-and-type',
      export: '/assets/export/csv',
      types: '/asset-types',
      categories: '/asset-categories',
      categoryById: (id) => `/asset-categories/${id}`,
    },
    
    purchaseBills: {
      create: '/purchase-bills',
      list: '/purchase-bills',
    },

    inspectionHistory: {
      create: '/inspection-history',
    },

    maintenanceHistory: {
      create: '/maintenance-history',
      count: '/maintenance-history/count',
    },

    insurance: {
      create: '/insurance',
    },
    // Consignments
    consignments: {
      list: '/consignments',
      create: '/consignments',
      update: (id) => `/consignments/${id}`,
      delete: (id) => `/consignments/${id}`,
      details: (id) => `/consignments/${id}`,
      updateStatus: (id) => `/consignments/${id}/status`,
      dispatch: (id) => `/consignments/${id}/dispatch`,
      assetsStatus: (id) => `/consignments/${id}/assets/status`,
      deliveryDetails: (id) => `/consignments/delivery-details/${id}`,
    },

    // Consignment Return Assets
    consignmentReturnAssets: {
      list: '/consignment/assets/return',
      details: (id) => `/consignment/assets/return/${id}`,
      deliver: (id) => `/consignments/${id}/deliver`,
      assets: (id) => `/consignments/${id}/assets`,
      assetById: (consignmentId, assetId) => `/consignment/assets/return/${consignmentId}/${assetId}`,
      inTransitReturns: '/consignments/in-transit-returns',
    },
    
    // Documents
    documents: {
      list: '/documents',
      upload: '/documents/upload',
      download: (id) => `/documents/${id}/download`,
      delete: (id) => `/documents/${id}`,
      details: (id) => `/documents/${id}`,
    },
    
    // Upload
    upload: '/upload',
    
    // Tickets
    tickets: {
      list: '/tickets',
      create: '/tickets',
      update: (id) => `/tickets/${id}`,
      delete: (id) => `/tickets/${id}`,
      details: (id) => `/tickets/${id}`,
      myTickets: '/tickets/my-tickets',
      pendingApproval: '/tickets/pending-approval',
    },
    
    // Allocations
    allocations: {
      list: '/allocations',
      create: '/allocations',
      update: (id) => `/allocations/${id}`,
      delete: (id) => `/allocations/${id}`,
      details: (id) => `/allocations/${id}`,
      myAssets: '/allocations/my-assets',
    },

    leaseExtensions: {
      list: '/lease-extensions',
      byCampusManager: (id) => `/lease-extensions/campus-manager/${id}`,
      review: (id) => `/lease-extensions/${id}/review`,
      complete: (id) => `/lease-extensions/${id}/complete`,
    },

    // Locations
    locations: {
      list: '/locations',
      byCampus: (campusId) => `/locations/campus/${campusId}`,
      details: (id) => `/locations/${id}`,
    },
    
    // Dashboard
    dashboard: {
      stats: '/dashboard/stats',
      charts: '/dashboard/charts',
    },
    
    // User
    user: {
      me: '/user/me',
      myManager: '/user/me/manager',
    },

    // Campus Incharge
    campusIncharge: {
      list: '/campus-incharge',
      create: '/campus-incharge',
      update: (id) => `/campus-incharge/${id}`,
      delete: (id) => `/campus-incharge/${id}`,
    },

    // Users
    users: {
      list: '/users',
      details: (id) => `/users/${id}`,
      changeRole: (id) => `/users/${id}/role`,
      managerAssets: (managerId) => `/users/manager/${managerId}/assets`,
    },
    schools: {
      list: '/schools',
      create: '/schools',
      delete: (id) => `/schools/${id}`,
    }
  },
  
  // Helper function to get full API URL
  getApiUrl: (endpoint) => {
    return `${config.apiBaseUrl}${endpoint}`;
  },
  
  // Helper function to get full app URL
  getAppUrl: (path = '') => {
    return `${config.appUrl}${path}`;
  },
};

export default config;
