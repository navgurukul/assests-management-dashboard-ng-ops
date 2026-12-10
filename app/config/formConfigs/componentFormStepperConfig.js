import * as Yup from 'yup';

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://asset-dashboard.navgurukul.org/api';

// Break down the component form into logical steps
export const componentStepperConfig = [
  {
    label: 'Component Source',
    description: 'Specify where the component came from and purchase details',
    fields: [
      {
        name: 'sourceType',
        label: 'Source Type',
        type: 'radio',
        required: true,
        options: [
          { value: 'NEW_PURCHASE', label: 'New Purchase' },
          { value: 'EXTRACTED', label: 'Extracted from Old Device' }
        ]
      },
      // New Purchase fields
      {
        name: 'invoiceNumber',
        label: 'Invoice Number',
        type: 'text',
        placeholder: 'Enter invoice number',
        required: false,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      },
      {
        name: 'purchaseOrderNumber',
        label: 'Purchase Order Number',
        type: 'text',
        placeholder: 'Enter PO number',
        required: false,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      },
      // {
      //   name: 'purchaseVendorName',
      //   label: 'Vendor Name',
      //   type: 'select',
      //   placeholder: 'Select vendor',
      //   required: false,
      //   showIf: { field: 'sourceType', value: 'NEW_PURCHASE' },
      //   options: [
      //     { value: 'Vendor A', label: 'Vendor A' },
      //     { value: 'Vendor B', label: 'Vendor B' },
      //     { value: 'Vendor C', label: 'Vendor C' },
      //     { value: 'Vendor D', label: 'Vendor D' },
      //     { value: 'Vendor E', label: 'Vendor E' }
      //   ]
      // },
      {
        name: 'vendorDetails',
        label: 'Vendor Details',
        type: 'textarea',
        placeholder: 'Enter vendor details',
        required: false,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      },
      // Location fields
      {
        name: 'campusId',
        label: 'Campus',
        type: 'api-autocomplete',
        placeholder: 'Search and select campus',
        apiUrl: baseUrl + '/campuses',
        queryKey: ['campuses'],
        labelKey: 'campusName',
        valueKey: 'id',
        required: false,
      },
      {
        name: 'locationId',
        label: 'Location',
        type: 'api-autocomplete',
        placeholder: 'Search and select location',
        apiUrl: baseUrl + '/locations/campus/',
        queryKey: ['locations'],
        labelKey: 'name',
        valueKey: 'id',
        required: false,
        dependsOn: {
          field: 'campusId',
          paramKey: 'campusId',
        },
      },
      // Extracted from device fields
      {
        name: 'sourceDeviceTag',
        label: 'Source Device Tag',
        type: 'api-autocomplete',
        placeholder: 'Search and select device',
        apiUrl: baseUrl + '/assets',
        queryKey: ['assets'],
        labelKey: 'assetTag',
        valueKey: 'id',
        required: false,
        showIf: { field: 'sourceType', value: 'EXTRACTED' },
        dependsOn: {
          field: 'campusId',
          paramKey: 'campusId',
        },
      },
      {
        name: 'sourceDeviceType',
        label: 'Source Device Type',
        type: 'text',
        placeholder: 'Enter device type',
        required: false,
        showIf: { field: 'sourceType', value: 'EXTRACTED' }
      },
      {
        name: 'extractionDate',
        label: 'Extraction Date',
        type: 'date',
        placeholder: 'Select extraction date',
        required: false,
        showIf: { field: 'sourceType', value: 'EXTRACTED' }
      },
      {
        name: 'extractionReason',
        label: 'Extraction Reason',
        type: 'select',
        placeholder: 'Select reason',
        required: false,
        showIf: { field: 'sourceType', value: 'EXTRACTED' },
        options: [
          { value: 'DEVICE_SCRAP', label: 'Device Scrap' },
          { value: 'UPGRADE', label: 'Upgrade' },
          { value: 'REPAIR', label: 'Repair' },
          { value: 'TESTING', label: 'Testing' },
          { value: 'OTHER', label: 'Other' }
        ]
      },
      {
        name: 'extractionTechnician',
        label: 'Technician Name',
        type: 'api-autocomplete',
        placeholder: 'Search and select technician',
        apiUrl: baseUrl + '/it-coordinators',
        queryKey: ['it-coordinators'],
        valueKey: 'id',
        required: false,
        showIf: { field: 'sourceType', value: 'EXTRACTED' },
        dataPath: 'data.users', // Path to the users array in the API response
        formatLabel: (user) => `${user.firstName} ${user.lastName}`, // Display full name
      },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        placeholder: 'Select condition',
        required: true,
        showIf: { field: 'sourceType', value: 'EXTRACTED' },
        options: [
          { value: 'NEW', label: 'New' },
          { value: 'LIKE_NEW', label: 'Like New' },
          { value: 'GOOD', label: 'Good' },
          { value: 'FAIR', label: 'Fair' },
          { value: 'POOR', label: 'Poor' },
          { value: 'NOT_WORKING', label: 'Not Working' }
        ]
      },
      // Purchase Details (only for New Purchase)
      {
        name: 'purchaseDate',
        label: 'Purchase Date',
        type: 'date',
        placeholder: 'Select purchase date',
        required: true,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      },
      {
        name: 'purchasePrice',
        label: 'Purchase Price (₹)',
        type: 'number',
        placeholder: 'Enter purchase price',
        required: false,
        min: 0,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      },
      {
        name: 'warrantyExpiryDate',
        label: 'Warranty Expiry Date',
        type: 'date',
        placeholder: 'Select warranty expiry date',
        required: true,
        showIf: { field: 'sourceType', value: 'NEW_PURCHASE' }
      }
    ]
  },
  {
    label: 'Basic Information',
    description: 'Enter the core details about the component',
    fields: [
      {
        name: 'componentType',
        label: 'Component Type',
        type: 'api-autocomplete',
        placeholder: 'Search and select component type',
        apiUrl: baseUrl + '/asset-types',
        queryKey: ['asset-types'],
        labelKey: 'name',
        valueKey: 'id',
        required: true,
        filterCategory: 'Components',// Filter to show only COMPONENT category
      },
      {
        name: 'brand',
        label: 'Brand/Manufacturer',
        type: 'text',
        placeholder: 'e.g., Kingston, Samsung, Seagate',
        required: true
      },
      {
        name: 'modelNumber',
        label: 'Model Number',
        type: 'text',
        placeholder: 'Enter model number',
        required: true
      },
      {
        name: 'specifications',
        label: 'Specifications',
        type: 'text',
        placeholder: 'e.g., 8GB DDR4 2666MHz, 512GB NVMe',
        required: true,
        helpText: 'Detailed specifications of the component'
      },
      {
        name: 'serialNumber',
        label: 'Serial Number',
        type: 'text',
        placeholder: 'Enter serial number',
        required: false
      }
    ]
  },
  {
    label: 'Documents',
    description: 'Attach bills, invoices, and other documents',
    fields: [
      {
        name: 'documents',
        label: 'Bills/Invoices/Documents',
        type: 'document-selector',
        required: false,
        // Bills/invoices are mandatory only for new purchases; extracted components may not have any
        requiredIf: { field: 'sourceType', value: 'NEW_PURCHASE' },
        allowMultiple: true,
        documentType: 'INVOICE',
        helpText: 'At least one document is required for New Purchase (optional for components extracted from an old device). You can link to existing Bills or upload new ones. One bill can be linked to multiple components.Upload files with descriptive names. Avoid generic names like IMG_1234, Screenshot, or WhatsApp Image. '
      }
    ]
  }
];

// Same validation schema
export const componentFormValidationSchema = Yup.object().shape({
  componentType: Yup.string().required('Component type is required'),
  brand: Yup.string().required('Brand is required'),
  modelNumber: Yup.string().required('Model number is required'),
  specifications: Yup.string().required('Specifications are required'),
  serialNumber: Yup.string(),
  purchaseDate: Yup.date().when('sourceType', {
    is: 'NEW_PURCHASE',
    then: (schema) => schema.required('Purchase date is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  warrantyExpiryDate: Yup.date().when('sourceType', {
    is: 'NEW_PURCHASE',
    then: (schema) => schema.required('Warranty expiry date is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  purchasePrice: Yup.number()
    .min(0, 'Price cannot be negative')
    .when('sourceType', {
      is: 'NEW_PURCHASE',
      then: (schema) => schema.required('Purchase price is required'),
      otherwise: (schema) => schema.notRequired()
    }),
  sourceType: Yup.string()
    .oneOf(['NEW_PURCHASE', 'EXTRACTED'])
    .required('Source type is required'),
  condition: Yup.string()
    .oneOf(['GOOD', 'POOR', 'MODERATE'])
    .when('sourceType', {
      is: 'EXTRACTED',
      then: (schema) => schema.required('Condition is required'),
      otherwise: (schema) => schema.notRequired()
    }),
  documents: Yup.array().when('sourceType', {
    is: 'NEW_PURCHASE',
    then: (schema) => schema
      .min(1, 'At least one document is required')
      .required('Please upload or link at least one document'),
    otherwise: (schema) => schema.notRequired()
  })
});

// Initial values for form
export const componentFormInitialValues = {
  componentTag: 'COMP-' + Date.now(),
  componentType: '',
  brand: '',
  modelNumber: '',
  specifications: '',
  serialNumber: '',
  purchaseDate: '',
  warrantyExpiryDate: '',
  purchasePrice: '',
  sourceType: 'NEW_PURCHASE',
  invoiceNumber: '',
  purchaseOrderNumber: '',
  purchaseVendorName: '',
  vendorDetails: '',
  sourceDeviceTag: '',
  sourceDeviceType: '',
  extractionDate: '',
  extractionReason: '',
  extractionTechnician: '',
  campusId: '',
  locationId: '',
  condition: 'GOOD',
  documents: []
};
