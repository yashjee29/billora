import { useMemo, useState } from "react";
import countries from "../../data/mockCountries";

type StoreInfo = {
  name: string;
  type: string;
};

export function useSettings() {
  const [companyName, setCompanyName] = useState("StockPro Trading LLC");
  const [phoneNumber, setPhoneNumber] = useState("+971 4 123 4567");
  const [address, setAddress] = useState("Industrial Area 4, Dubai");
  const [logoFileName, setLogoFileName] = useState<string | null>(null);

  const [currency, setCurrency] = useState("");
  const [productCodePrefix, setProductCodePrefix] = useState("C/");
  const [invoiceFormat, setInvoiceFormat] = useState("INV-{YYYY}-{###}");
  const [purchaseOrderFormat, setPurchaseOrderFormat] = useState("PO-{YYYY}-{###}");
  const [vatNumber, setVatNumber] = useState("100123456700003");

  const [stores, setStores] = useState<StoreInfo[]>([
    { name: "Dubai Main Store", type: "Main Location" },
    { name: "Abu Dhabi Branch", type: "Branch" },
    { name: "Sharjah Outlet", type: "Branch" },
  ]);

  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true);
  const [backupFrequency, setBackupFrequency] = useState("daily");
  const [retentionPeriod, setRetentionPeriod] = useState("30_days");

  const backupFrequencyOptions = useMemo(
    () => [
      { label: "Daily", value: "daily" },
      { label: "Weekly", value: "weekly" },
      { label: "Monthly", value: "monthly" },
    ],
    []
  );

  const retentionOptions = useMemo(
    () => [
      { label: "7 days", value: "7_days" },
      { label: "14 days", value: "14_days" },
      { label: "30 days", value: "30_days" },
      { label: "90 days", value: "90_days" },
    ],
    []
  );

  function handleLogoSelect(file: File) {
    setLogoFileName(file.name);
  }

  function addStore() {
    setStores((prev) => [
      ...prev,
      { name: `New Store ${prev.length + 1}`, type: "Branch" },
    ]);
  }

  function editStore(_storeName: string) {
    return;
  }

  function saveAllChanges() {
    return;
  }

  return {
    countries,
    companyName,
    setCompanyName,
    phoneNumber,
    setPhoneNumber,
    address,
    setAddress,
    logoFileName,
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
  };
}
