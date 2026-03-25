import SettingsHeader from "../panels/SettingsHeader";
import CompanyDetailsPanel from "../panels/CompanyDetailsPanel";
import InvoiceConfigPanel from "../panels/InvoiceConfigPanel";
import StoreManagementPanel from "../panels/StoreManagementPanel";
import BackupSettingsPanel from "../panels/BackupSettingsPanel";
import { Save } from "lucide-react";
import { useSettings } from "../hooks/useSettings";

export default function SettingsPage() {
  const {
    countries,
    companyName,
    setCompanyName,
    phoneNumber,
    setPhoneNumber,
    address,
    setAddress,
    handleLogoSelect,
    currency,
    setCurrency,
    productCodePrefix,
    setProductCodePrefix,
    invoiceFormat,
    setInvoiceFormat,
    purchaseOrderFormat,
    setPurchaseOrderFormat,
    vatNumber,
    setVatNumber,
    stores,
    addStore,
    editStore,
    autoBackupEnabled,
    setAutoBackupEnabled,
    backupFrequency,
    setBackupFrequency,
    retentionPeriod,
    setRetentionPeriod,
    backupFrequencyOptions,
    retentionOptions,
    saveAllChanges,
  } = useSettings();

  return (
    <div className="space-y-8">

      <SettingsHeader />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <CompanyDetailsPanel
          companyName={companyName}
          onCompanyNameChange={setCompanyName}
          phoneNumber={phoneNumber}
          onPhoneNumberChange={setPhoneNumber}
          address={address}
          onAddressChange={setAddress}
          onLogoSelect={handleLogoSelect}
        />
        <InvoiceConfigPanel
          countries={countries}
          currency={currency}
          onCurrencyChange={setCurrency}
          productCodePrefix={productCodePrefix}
          onProductCodePrefixChange={setProductCodePrefix}
          invoiceFormat={invoiceFormat}
          onInvoiceFormatChange={setInvoiceFormat}
          purchaseOrderFormat={purchaseOrderFormat}
          onPurchaseOrderFormatChange={setPurchaseOrderFormat}
          vatNumber={vatNumber}
          onVatNumberChange={setVatNumber}
        />
        <StoreManagementPanel stores={stores} onAddStore={addStore} onEditStore={editStore} />
        <BackupSettingsPanel
          autoBackupEnabled={autoBackupEnabled}
          onAutoBackupChange={setAutoBackupEnabled}
          backupFrequency={backupFrequency}
          onBackupFrequencyChange={setBackupFrequency}
          retentionPeriod={retentionPeriod}
          onRetentionPeriodChange={setRetentionPeriod}
          backupFrequencyOptions={backupFrequencyOptions}
          retentionOptions={retentionOptions}
        />
      </div>

      <div className="flex justify-end">
        <button onClick={saveAllChanges} className="bg-white/90 hover:bg-white/50 text-black transition px-6 py-3 rounded-xl font-medium flex items-center gap-2">
          <Save size={18} />
          Save All Changes
        </button>
      </div>
    </div>
  );
}