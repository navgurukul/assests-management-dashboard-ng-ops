'use client';

import React, { useState } from 'react';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import GenericForm from '@/components/molecules/GenericForm';
import CustomButton from '@/components/atoms/CustomButton';
import ApiAutocomplete from '@/components/atoms/ApiAutocomplete';
import apiService from '@/app/utils/apiService';
import config from '@/app/config/env.config';
import { assetCategoryField } from '@/app/config/formConfigs/assetFormConfig';
import { getCategoryConfig, getNoCategoryConfig } from '@/app/config/formConfigs/categoryFormConfigs';
import { toast } from '@/app/utils/toast';

export default function CreateAsset() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assetCategoryId, setAssetCategoryId] = useState('');
  const [assetCategoryName, setAssetCategoryName] = useState('');
  const [creationMode, setCreationMode] = useState('single');

  const currentConfig = getCategoryConfig(assetCategoryName) ?? getNoCategoryConfig();
  const handleCreationModeChange = (mode) => { setCreationMode(mode); setAssetCategoryId(''); setAssetCategoryName('');};
  
  // Categories whose assets need a unique identifier per asset (serial no., vehicle no.),
  // which bulk creation cannot collect individually.
  const bulkBlockedCategories = new Set(['IT & Electronics', 'Vehicles & Mobility']);
  const categoryFilterFn = creationMode === 'bulk'
    ? (category) => assetCategoryField.filterFn(category) && !bulkBlockedCategories.has(category.name)
    : assetCategoryField.filterFn;

  const bulkExcludedFields = new Set([
    'serialNumber', 'serviceBillDocument', 'amcDocument', 'needsServicing',
    'hasAmcInsurance', 'inspectionDate', 'nextInspectionDate', 'inspectionStatus', 'inspectionCost',
    'inspectionRemark', 'serviceDate', 'nextServiceDate', 'serviceStatus', 'serviceProvider',
    'serviceCost', 'serviceRemark', 'amcStartDate', 'amcExpiryDate', 'healthStatus', 'amcProvider',
    'amcCost', 'amcProviderDetails', 'amcRemark',
  ]);

  const bulkAssetFields = currentConfig.fields
    .filter((field) => !bulkExcludedFields.has(field.name))
    .map((field) => {
      if (field.name === 'cost') return { ...field, label: 'Cost (per asset)', placeholder: 'Enter cost of each asset (optional)' };
      return field;
    });
  const assetTypeFieldIndex = bulkAssetFields.findIndex((field) => field.name === 'assetTypeId');
  const bulkFields = [
    ...bulkAssetFields.slice(0, assetTypeFieldIndex + 1),
    { name: 'count', label: 'Quantity', type: 'number', min: 1, max: 50, required: true, placeholder: 'e.g. 10' },
    ...bulkAssetFields.slice(assetTypeFieldIndex + 1),
  ];
  const bulkInitialValues = { ...currentConfig.initialValues, count: '', assetCategoryId };
  const bulkValidationSchema = Yup.object().shape({
    ...currentConfig.validationSchema.fields,
    count: Yup.number().transform((value, originalValue) => (originalValue === '' ? undefined : value)).typeError('Quantity must be a number').integer('Quantity must be a whole number').min(1, 'Quantity must be at least 1').max(50, 'You can create at most 50 assets at once').required('Quantity is required'),
    serialNumber: Yup.string().notRequired(),
  });

  const handleFormSubmit = async (values) => {
    if (!assetCategoryId) {
      toast.error('Please select an asset category first.');
      return;
    }

    setIsSubmitting(true);

    if (creationMode === 'bulk' && bulkBlockedCategories.has(assetCategoryName)) {
      toast.error(`Bulk creation is not available for ${assetCategoryName}.`);
      setIsSubmitting(false);
      return;
    }

    const loadingToastId = toast.loading(creationMode === 'bulk' ? 'Creating assets...' : 'Creating asset...');

    try {
      // Coerce string fields the API expects as numbers; strip internal form-only fields
      const {
        count,
        assetTypeName,
        assetCategoryId: _assetCategoryId,
        assetCategoryName: _assetCategoryName,
        purchaseBills,
        serviceBillDocument,
        amcDocument,
        needsServicing,
        hasAmcInsurance,
        inspectionDate,
        nextInspectionDate,
        inspectionStatus,
        inspectionCost,
        inspectionRemark,
        serviceDate,
        nextServiceDate,
        serviceStatus,
        serviceProvider,
        serviceCost,
        serviceRemark,
        amcStartDate,
        amcExpiryDate,
        healthStatus,
        amcProvider,
        amcCost,
        amcProviderDetails,
        amcRemark,
        ...rest
      } = values;

      const toDateTime = (dateStr) => {
        if (!dateStr) return undefined;
        return new Date(dateStr).toISOString(); // "2026-06-18" → "2026-06-18T00:00:00.000Z"
      };

      const toNumber = (value) =>
        value !== '' && value !== null && value !== undefined ? Number(value) : undefined;

      if (creationMode === 'bulk') {
        const { status: _status, condition: _condition, charger: _charger,...sharedDetails } = rest;
        const bulkPayload = {
          count: Number(count),
          ...sharedDetails,
          cost: toNumber(sharedDetails.cost) ?? 0, // per-asset cost, not the total
          purchaseDate: values.sourceType === 'PURCHASED' ? values.purchaseDate : undefined,
          purchaseBillId: purchaseBills?.[0]?.id || undefined,
        };
        const filteredBulkPayload = Object.fromEntries(
          Object.entries(bulkPayload).filter(([, value]) => value !== '' && value !== undefined && value !== null),
        );
        await apiService.post(config.endpoints.assets.bulkCreate, filteredBulkPayload);
        toast.success(`${count} assets created successfully!`);
        router.push('/assets');
        return;
      }

      const assetTypeFieldMap = {
        processor: ['Laptop', 'Desktop', 'Server', 'CPU', 'Tablet', 'Smartphone'],
        ramSizeGB: ['Laptop', 'Desktop', 'Server', 'RAM', 'Tablet', 'Smartphone'],
        storageSizeGB: ['Laptop', 'Desktop', 'Server', 'SSD', 'HDD', 'External Hard Drive', 'USB Flash Drive', 'Tablet', 'Smartphone'],
        charger: ['Laptop', 'Tablet', 'Smartphone'],
      };

      // Build raw payload with type coercion
      const rawPayload = {
        ...rest,
        status: 'IN_STOCK', // Always set to IN_STOCK for new assets
        ramSizeGB: values.ramSizeGB ? parseInt(values.ramSizeGB, 10) : undefined,
        storageSizeGB: values.storageSizeGB ? parseInt(values.storageSizeGB, 10) : undefined,
        cost: toNumber(values.cost),
        purchaseBillId: values.purchaseBills?.[0]?.id || undefined,
        isMaintanceAndInspection: Boolean(needsServicing),
        isInsurance: Boolean(hasAmcInsurance),
      };

      if (needsServicing) {
        // Service record → maintenance-history (carries cost, provider and bill).
        // Also mirror the date into the top-level serviceDate summary (date-only, per asset schema).
        if (serviceDate) {
          rawPayload.serviceDate = serviceDate;
          rawPayload.maintenanceHistory = {
            serviceDate: toDateTime(serviceDate),
            nextServiceDate: toDateTime(nextServiceDate),
            serviceProvider: serviceProvider || undefined,
            cost: toNumber(serviceCost),
            healthStatus: serviceStatus || undefined,
            notes: serviceRemark || undefined,
            billId: serviceBillDocument?.[0]?.id || undefined,
          };
        }
        // Inspection-history
        if (inspectionDate) {
          rawPayload.inspectionHistory = {
            inspectionDate: toDateTime(inspectionDate),
            nextInspectionDate: toDateTime(nextInspectionDate),
            healthStatus: inspectionStatus || undefined,
            cost: toNumber(inspectionCost),
            notes: inspectionRemark || undefined,
          };
        }
      }

      if (hasAmcInsurance) {
        rawPayload.insurance = {
          amcStartDate: toDateTime(amcStartDate),
          amcExpiryDate: toDateTime(amcExpiryDate),
          insuranceProvider: amcProvider || undefined,
          insuranceProviderDetails: amcProviderDetails || undefined,
          cost: toNumber(amcCost),
          healthStatus: healthStatus || undefined,
          notes: amcRemark || undefined, 
          policyDocumentId: amcDocument?.[0]?.id || undefined,
        };
      }

      // Remove fields not relevant to the selected asset type
      Object.keys(assetTypeFieldMap).forEach((field) => {
        const allowedTypes = assetTypeFieldMap[field];
        if (!allowedTypes.includes(assetTypeName)) {
          delete rawPayload[field];
        }
      });

      // Remove purchaseDate if sourceType is DONATED or LOANED (not applicable)
      if (values.sourceType === 'DONATED' || values.sourceType === 'LOANED') {
        delete rawPayload.purchaseDate;
      }

      const payload = Object.fromEntries(
        Object.entries(rawPayload).filter(([, fieldValue]) => {
          if (fieldValue === '' || fieldValue === undefined || fieldValue === null) return false;
          return true;
        }),
      );

      // Make API call to create asset using apiService wrapper
      await apiService.post(
        config.endpoints.assets.create,
        payload
      );

      // Show success toast
      toast.success('Asset created successfully!');

      // Navigate back to assets list
      router.push('/assets');

    } catch (error) {
      console.error('Error creating asset:', error?.message, error?.status, error?.errors);

      const errorMessage = error?.message || 'Failed to create asset. Please try again.';
      const errorDetails = error?.errors ? ` - ${JSON.stringify(error.errors)}` : '';

      // Show error toast
      toast.error(`${errorMessage}${errorDetails}`);
    } finally {
      toast.dismiss(loadingToastId);
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push('/assets');
  };

  const fieldCallbacks = {
    onAssetTypeChange: (value, formik) => {
      // Always clear assetTypeName first; onItemSelect will re-set it if the item is found
      formik.setFieldValue('assetTypeName', '');
      // Reset spec fields when asset type changes so hidden fields don't carry stale values
      formik.setFieldValue('processor', '');
      formik.setFieldValue('ramSizeGB', '');
      formik.setFieldValue('storageSizeGB', '');
      formik.setFieldValue('charger', false);
    },
    onCampusChange: (value, formik) => {
      formik.setFieldValue('currentLocationId', '');
    },
    onSourceTypeChange: (value, formik) => {
      formik.setFieldValue('sourceBy', '');
    },
  };

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-4">
          <CustomButton
            text="Back to Assets"
            icon={ArrowLeft}
            onClick={() => router.push('/assets')}
            variant="secondary"
            size="sm"
            className="mb-6"
          />

          <div className="bg-(--surface) text-foreground rounded-xl shadow-sm border border-(--border) p-6">
            <h1 className="text-xl font-bold mb-2">{creationMode === 'bulk' ? 'Register Multiple Assets' : 'Register New Asset'}</h1>
            <p className="text-(--muted)">Fill in the details below to register assets in your inventory system</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-(--surface) text-foreground rounded-xl shadow-lg border border-(--border) p-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-foreground">Creation mode</p>
            <div
              className="flex w-full rounded-lg border border-(--border) bg-(--surface-soft) p-1"
              role="group"
              aria-label="Asset creation mode"
            >
              {[
                { id: 'single', label: 'Single asset' },
                { id: 'bulk', label: 'Bulk create' },
              ].map((mode) => {
                const isActive = creationMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCreationModeChange(mode.id)}
                    className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-(--surface) text-(--theme-main) shadow-sm'
                        : 'text-(--muted) hover:text-foreground'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mb-6">
            <ApiAutocomplete
              name={assetCategoryField.name}
              label={assetCategoryField.label}
              placeholder={assetCategoryField.placeholder}
              apiUrl={assetCategoryField.apiUrl}
              queryKey={assetCategoryField.queryKey}
              labelKey={assetCategoryField.labelKey}
              valueKey={assetCategoryField.valueKey}
              dataPath={assetCategoryField.dataPath}
              isRequired={assetCategoryField.required}
              filterFn={categoryFilterFn}
              value={assetCategoryId}
              onChange={(e) => {
                const categoryId = e.target.value;
                setAssetCategoryId(categoryId);
                if (!categoryId) {
                  setAssetCategoryName('');
                }
              }}
              onItemSelect={(item) => {
                if (!item) {
                  setAssetCategoryId('');
                  setAssetCategoryName('');
                  return;
                }
                setAssetCategoryId(item.id);
                setAssetCategoryName(item.name);
              }}
            />
          </div>

          <GenericForm
            key={`${assetCategoryId}-${creationMode}`}
            fields={creationMode === 'bulk' ? bulkFields : currentConfig.fields}
            initialValues={creationMode === 'bulk' ? bulkInitialValues : { ...currentConfig.initialValues, assetCategoryId }}
            validationSchema={creationMode === 'bulk' ? bulkValidationSchema : currentConfig.validationSchema}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
            submitButtonText={creationMode === 'bulk' ? 'Create Assets' : 'Create Asset'}
            isSubmitting={isSubmitting}
            fieldCallbacks={fieldCallbacks}
          />
        </div>
      </div>
    </div>
  );
}
