import { Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SettingsCard from "../components/SettingsCard";
import StoreItem from "../components/StoreItem";

interface StoreInfo {
  name: string;
  type: string;
}

interface StoreManagementPanelProps {
  stores: StoreInfo[];
  onAddStore: () => void;
  onEditStore: (storeName: string) => void;
}

export default function StoreManagementPanel({ stores, onEditStore }: StoreManagementPanelProps) {
  const navigate = useNavigate();

  return (
    <SettingsCard
      title="Store Management"
      icon={<Store size={18} className="text-blue-500" />}
      action={
        <button
          onClick={() => navigate("/owner/settings/add-store")}
          className="bg-white/90 text-black px-4 py-2 rounded-xl text-base hover:bg-white/70"
        >
          Add Store
        </button>
      }
    >
      {stores.map((store) => (
        <StoreItem key={store.name} name={store.name} type={store.type} onEdit={() => onEditStore(store.name)} />
      ))}
    </SettingsCard>
  );
}