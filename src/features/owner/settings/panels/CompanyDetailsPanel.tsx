import { Building2 } from "lucide-react";
import SettingsCard from "../components/SettingsCard";
import SettingsInput from "../components/SettingsInput";
import LogoUploader from "../components/LogoUploader";

interface CompanyDetailsPanelProps {
  companyName: string;
  onCompanyNameChange: (value: string) => void;
  phoneNumber: string;
  onPhoneNumberChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  onLogoSelect: (file: File) => void;
}

export default function CompanyDetailsPanel({
  companyName,
  onCompanyNameChange,
  phoneNumber,
  onPhoneNumberChange,
  address,
  onAddressChange,
  onLogoSelect,
}: CompanyDetailsPanelProps) {
  return (
    <SettingsCard
      title="Company Details"
      icon={<Building2 size={18} className="text-blue-500" />}
    >
      <SettingsInput
        label="Company Name"
        value={companyName}
        onChange={onCompanyNameChange}
      />

      <SettingsInput
        label="Phone Number"
        value={phoneNumber}
        onChange={onPhoneNumberChange}
      />

      <SettingsInput
        label="Address"
        value={address}
        onChange={onAddressChange}
      />

      <LogoUploader onFileSelect={onLogoSelect} />
    </SettingsCard>
  );
}